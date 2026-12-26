import assert from 'node:assert/strict';
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {registerHooks} from 'node:module';
import {join, resolve} from 'node:path';
import ts from 'typescript';

// Node's TypeScript loader needs explicit extensions. The Angular docs use
// extensionless imports, so resolve those while loading the shared catalog.
const hook = registerHooks({
    resolve(specifier, context, next) {
        if (context.parentURL?.includes('/docs/site/src/') && specifier.startsWith('./')) {
            const file = new URL(specifier + '.ts', context.parentURL);

            if (existsSync(file)) {
                return next(file.href, context);
            }
        }

        return next(specifier, context);
    },
});

const {HARNESS_REFERENCES, makeExample} = await import('../docs/site/src/harness-reference.ts');
const {V4_COMPONENTS} = await import('../integration/angular-app-v4/src/component-inventory.ts');
hook.deregister();

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const dist = resolve('dist/package');
const manifest = readJson(join(dist, 'package.json'));
const root = readJson('package.json');
const fixture = readJson('integration/angular-app-v4/package.json');
const rootTypes = join(dist, manifest.exports['.'].types);
const v4Types = join(dist, manifest.exports['./v4'].types);
const program = ts.createProgram([rootTypes, v4Types], {
    module: ts.ModuleKind.NodeNext,
    target: ts.ScriptTarget.ESNext,
    paths: {[manifest.name]: [rootTypes]},
    types: [],
});
const checker = program.getTypeChecker();

function entrypoint(file, importPath, taigaVersion) {
    const source = program.getSourceFile(file);
    const module = source && checker.getSymbolAtLocation(source);
    assert.ok(module, 'Missing package declarations for ' + importPath);

    return {
        importPath,
        taigaVersion,
        exports: new Map(checker.getExportsOfModule(module).map((symbol) => [symbol.name, symbol])),
    };
}

const v5 = entrypoint(rootTypes, manifest.name, root.devDependencies['@taiga-ui/core']);
const v4 = entrypoint(v4Types, manifest.name + '/v4', fixture.dependencies['@taiga-ui/core']);
const references = new Map(HARNESS_REFERENCES.map((entry) => [entry.api, entry]));

function describe(entry, api, component, name) {
    const factory = entry.exports.get(api);
    assert.ok(factory, `Missing ${api} from ${entry.importPath}`);
    const signature = checker.getTypeOfSymbol(factory).getCallSignatures()[0];
    assert.ok(signature, `${api} must export a callable factory`);

    const harness = signature.getReturnType();
    const methods = harness.getProperties().flatMap((symbol) => {
        if (
            symbol.declarations?.some(
                (declaration) =>
                    ts.getCombinedModifierFlags(declaration) & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected),
            )
        ) {
            return [];
        }

        return checker
            .getTypeOfSymbol(symbol)
            .getCallSignatures()
            .map((method) => ({
                name: symbol.name,
                signature: checker.signatureToString(method, undefined, ts.TypeFormatFlags.NoTruncation),
            }));
    });

    const reference = references.get(api);

    return {
        component,
        factory: api,
        entrypoint: entry.importPath,
        verifiedFixtureVersion: entry.taigaVersion,
        host:
            api === 'tuiSelect' || api === 'tuiComboBox' || api === 'tuiMultiSelect'
                ? 'Locator for the enclosing tui-textfield'
                : api === 'tuiDialog'
                  ? 'Locator for the individual tui-dialog'
                  : 'Locator for the component host in the application',
        methods: methods.sort((left, right) => left.name.localeCompare(right.name)),
        exampleScope: reference ? (api === 'tuiSelect' || api === 'tuiComboBox' ? 'fixture' : 'template') : null,
        example: reference ? makeExample({...reference, name}, entry === v4 ? 'v4' : 'v5') : null,
    };
}

const harnesses = [
    ...HARNESS_REFERENCES.map((entry) => describe(v5, entry.api, entry.id, entry.name)),
    ...V4_COMPONENTS.filter(({verified, helper}) => verified && helper).map(({group, name, helper}) =>
        describe(v4, helper, group.toLowerCase() + '/' + name, name),
    ),
];

const output = process.argv[2] ?? 'dist/harness-metadata.json';
writeFileSync(
    output,
    JSON.stringify(
        {
            schemaVersion: 1,
            packageVersion: manifest.version,
            harnesses,
        },
        null,
        2,
    ) + '\n',
);

console.log(`Generated ${harnesses.length} harness descriptions in ${output}`);
