export default {
    'fix:lint:ai': run('lint:ai', '--fix'),
    'test': () => `tape '{lib,bin}/**/*.spec.*'`,
};
