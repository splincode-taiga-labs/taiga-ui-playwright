import {V4_COMPONENTS} from '../../../integration/angular-app-v4/src/component-inventory';
import type {HarnessEntry} from './harness-catalog';

export interface V4HarnessEntry extends HarnessEntry {
    readonly api: string | null;
}

// The CI fixture inventory is the single source of verified v4 coverage.
export const V4_CATALOG: readonly V4HarnessEntry[] = V4_COMPONENTS.map((item) => ({
    id: 'v4/' + item.group.toLowerCase() + '/' + item.name,
    category: item.group,
    name: item.name,
    path: item.path,
    api: item.helper,
    status: item.verified ? 'done' : 'todo',
}));
