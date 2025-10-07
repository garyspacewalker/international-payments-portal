module.exports = {
root: true,
env: { node: true, es2022: true, browser: true },
extends: ['eslint:recommended'],
ignorePatterns: ['dist', 'node_modules'],
parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
rules: { 'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }] },
};