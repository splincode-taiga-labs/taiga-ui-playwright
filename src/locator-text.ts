export function exactText(label: string): RegExp {
    const escaped = label.trim().replace(/[.*+?^$()|[\]{}\\]/g, '\\$&');

    return new RegExp('^\\s*' + escaped.replace(/\s+/g, '\\s+') + '\\s*$');
}
