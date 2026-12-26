import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import ts from 'typescript';

const exec = promisify(execFile);
const packageName = '@taiga-ui-labs/playwright';
const entrypoints = ['.', './v4'];
const current = fileURLToPath(new URL('../dist/package', import.meta.url));
const baseline = process.argv[2];

assert.match(baseline ?? '', /^\d+\.\d+\.\d+$/, 'Pass the previous stable npm version');

const printer = ts.createPrinter({removeComments: true});
const print = (node) => printer.printNode(ts.EmitHint.Unspecified, node, node.getSourceFile());

async function declarations(directory) {
    const manifest = JSON.parse(await readFile(join(directory, 'package.json'), 'utf8'));
    const files = entrypoints.map((entrypoint) => join(directory, manifest.exports[entrypoint].types));
    const program = ts.createProgram(files, {
        module: ts.ModuleKind.NodeNext,
        target: ts.ScriptTarget.ESNext,
        paths: {[packageName]: [files[0]]},
        types: [],
    });
    const checker = program.getTypeChecker();
    const resolve = (symbol) => (symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol);

    function describe(symbol) {
        const signatures = new Map();

        function record(name, node) {
            const group = signatures.get(name) ?? [];

            group.push(print(node));
            signatures.set(name, group);
        }

        function visit(declaration, scope) {
            if (!ts.isClassDeclaration(declaration)) {
                record(scope + 'declaration', declaration);
                return;
            }

            // Compare the class header and existing public/protected members independently.
            const header = ts.factory.updateClassDeclaration(
                declaration,
                declaration.modifiers,
                declaration.name,
                declaration.typeParameters,
                declaration.heritageClauses,
                [],
            );

            record(scope + 'class', header);

            for (const member of declaration.members) {
                if (
                    member.modifiers?.some(({kind}) => kind === ts.SyntaxKind.PrivateKeyword) ||
                    (member.name && ts.isPrivateIdentifier(member.name))
                ) {
                    continue;
                }

                const prefix = member.modifiers?.some(({kind}) => kind === ts.SyntaxKind.StaticKeyword)
                    ? 'static '
                    : '';
                const name = member.name?.getText() ?? 'constructor';

                record(scope + prefix + name, member);
            }

            const type = checker.getTypeAtLocation(declaration);

            for (const base of checker.getBaseTypes(type) ?? []) {
                for (const node of base.symbol?.declarations ?? []) {
                    visit(node, scope + 'base ' + base.symbol.name + '.');
                }
            }
        }

        const resolved = resolve(symbol);

        assert.ok(resolved.declarations?.length, 'Cannot resolve ' + symbol.name);

        for (const declaration of resolved.declarations) {
            visit(declaration, '');
        }

        return signatures;
    }

    return files.map((file) => {
        const source = program.getSourceFile(file);
        assert.ok(source, 'Missing declaration file ' + file);
        const module = checker.getSymbolAtLocation(source);
        assert.ok(module, 'Missing declaration module ' + file);
        const exports = checker.getExportsOfModule(module);

        assert.ok(exports.length > 0, 'No public exports in ' + file);

        return new Map(exports.map((symbol) => [symbol.name, describe(symbol)]));
    });
}

const directory = await mkdtemp(join(tmpdir(), 'taiga-api-'));

try {
    const {stdout} = await exec(
        'npm',
        [
            'pack',
            packageName + '@' + baseline,
            '--json',
            '--ignore-scripts',
            '--registry',
            'https://registry.npmjs.org/',
        ],
        {cwd: directory},
    );
    const [{filename}] = JSON.parse(stdout);

    await exec('tar', ['-xf', filename], {cwd: directory});

    const [previous, candidate] = await Promise.all([declarations(join(directory, 'package')), declarations(current)]);
    const changes = [];

    for (const [index, entrypoint] of entrypoints.entries()) {
        for (const [name, oldSignatures] of previous[index]) {
            const newSignatures = candidate[index].get(name);

            for (const [member, before] of oldSignatures) {
                const after = newSignatures?.get(member);

                if (JSON.stringify(before) !== JSON.stringify(after)) {
                    changes.push(
                        `${entrypoint} ${name} ${member}\n  Previous: ${before.join(' ')}\n  Current: ${after?.join(' ') ?? '(removed)'}`,
                    );
                }
            }
        }
    }

    assert.equal(changes.length, 0, 'Published declarations changed:\n' + changes.join('\n'));
    console.log(`Public declarations for root and /v4 preserve all signatures from npm ${baseline}.`);
} finally {
    await rm(directory, {force: true, recursive: true});
}
