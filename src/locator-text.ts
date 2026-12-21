export function normalizeLabel(label: string): string {
    return label.trim().replace(/\s+/g, ' ');
}

export function exactText(label: string): RegExp {
    const escaped = normalizeLabel(label).replace(/[.*+?^$()|[\]{}\\]/g, '\\$&');

    return new RegExp('^\\s*' + escaped.replace(/ /g, '\\s+') + '\\s*$');
}
