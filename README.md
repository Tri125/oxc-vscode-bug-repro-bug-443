# https://github.com/oxc-project/oxc-vscode/issues/443

This repository intent is to reproduce the issue described by [False positive with a jsPlugin due to an inconsistent behaviour with the paths on Windows #443](https://github.com/oxc-project/oxc-vscode/issues/443).

A false positive of oxlint when using the jsPlugin eslint-plugin-turbo@2.11.13 with rule "eslint-plugin-turbo/no-undeclared-env-vars": "error".

The CLI runs the plugin correctly, while the oxc-vscode extension report a false positive.

In this repository there are two modules, one at the root and one in a workspace, both acessing a process.env.

The root `turbo.jscon` contain the field `globalEnv` which list the envvars that are whitelisted for the lint rule. Any module that calls `process.env.<myEnv>` with any of the envvar in `globalEnv` will not be an error.

If any other envvar is read, then the plugin will report an error.

In this repository both "HELLO" and "WORLD" are part of `globalEnv` and should not trigger any error during linting.

`pnpm lint` will not return any error, as expected.

However, if the oxc-vscode extension is installed and `src/index.ts` or `packages/helloWorld/src/index.ts` are opened in vscode the extension will incorrectly emit a false positive error.

**This issue is only reproducible on windows.**

This repository contain a devcontainer config file to test the difference under linux alpine.

**This issue has not been reproduced under a Linux filesystem** which hint at an issue regarding path matching.

When executed on windows, AI agent have noted that Oxlint calls the Turbo plugin with context.cwd = C:/repos/...

While calling oxlint from the terminal calls the Turbo plugin with context.cwd = C:\repos...

This could explain the difference in behaviour and the interoperability problem that was found.

## Versions used

```
VS Code extension: v1.64.1
oxlint: v1.94.0
oxfmt: v0.79.0
VS Code version: v1.48.0
Operating System and Version: Windows 11
Node Version: v24.22.3
Node Manager: pnpm@12.21.0
```
