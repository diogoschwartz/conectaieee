# Contributing to Conecta IEEE

[Leia este guia em português](CONTRIBUTING.md)

Conecta IEEE is an open-source project, and anyone can contribute. Submit all changes through a pull request (PR) on GitHub.

## Before you start

- Check the [project issues](https://github.com/diogoschwartz/conectaieee/issues) to find a task or see if someone has already reported your idea or the problem you found.
- When reporting a bug, include the steps to reproduce it, what happened, and what you expected to happen. If you are proposing a feature, explain the need it addresses.
- Fork the repository, clone your fork, and create a branch from `main`. To set up your environment and start the app, follow the README section on [running the main hub locally](README.md#executando-o-hub-principal-localmente).

## Open a pull request

1. Test the workflow you changed. For code changes, also verify the build with `npm run build` and check the types with `npx tsc --noEmit`.
2. Push your branch to GitHub and open a PR targeting `main` in the original repository. In the description, explain the feature you implemented, the bug you fixed, or the documentation you changed. Describe how you verified the change. If the PR resolves an issue, link it with `Closes #<number>`.
3. For every new feature or bug fix you can demonstrate, attach a demo to the PR description. A short video is preferred. A screenshot also works if it shows the result. For a bug fix, show the workflow where the bug occurred and the result after the fix.

## Review and merge

A member of the IEEE UnB Student Branch development team must approve the PR and will merge it after approval. If the reviewer requests changes, push them to the same branch to update the PR.
