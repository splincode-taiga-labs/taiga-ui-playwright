import taiga from '@taiga-ui/prettier-config';

export default {
    ...taiga,
    overrides: [
        ...taiga.overrides,
        {
            files: '*.md',
            options: {
                proseWrap: 'preserve',
                plugins: [...taiga.plugins, 'prettier-plugin-taiga-mdast'],
            },
        },
    ],
};
