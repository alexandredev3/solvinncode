<p align="center">
  <img src="./assets/prod/t3-black-web-icon-192x192.png" width="80" height="80" alt="Solvinn Code logo" />
</p>

<h1 align="center">Solvinn Code</h1>

<p align="center">The open-source control plane for coding agents.</p>

<p align="center">
  <a href="./docs/README.md"><strong>Docs</strong></a>
</p>

<p align="center">
  <img src="./.github/readme/hero.webp" width="100%" alt="Solvinn Code on desktop with a finished Claude thread, next to the phone app asking to approve a command from Codex" />
</p>

Solvinn Code runs the coding agents on your machine and gives them one fast interface. Start a thread at your desk, then approve the next step from your phone.

It works with Claude Code, Codex, Cursor, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, and any [ACP](./docs/user/providers-acp.md) agent. If an agent is set up on your computer, Solvinn Code can control it.

## What you get

- **Your subscriptions.** Solvinn Code does not resell tokens. It drives the agents you are already signed in to.
- **Every agent in one place.** Change models in the middle of a thread. Let Claude hand a task to Codex.
- **Desktop, web, and phone.** One server, and every client shows the same threads.
- **Remote ready.** Run agents on any machine. Connect over your local network, Tailscale, or [T3 Connect](./docs/user/remote-access.md).
- **Git built in.** Each thread can work in its own worktree. Review the diff, then commit, push, and open a pull request with one button.
- **Fast.** Performance is a feature here. We measure it, and we treat a dropped frame as a bug.
- **Open.** Source code is MIT licensed. If you don't like something, fork it under your own branding (see [Trademarks and forks](#trademarks-and-forks)).

## Install

Build Solvinn Code from source with the [development runbook](./docs/operations/00_development.md#first-checkout). [Desktop artifacts](./docs/operations/00_development.md#desktop-artifacts) covers packaging the desktop app for macOS, Windows, and Linux. The mobile app has its own [build guide](./apps/mobile/README.md), and [remote access](./docs/user/remote-access.md) connects it to your computer.

### Sign in to an agent

Solvinn Code needs one agent that is installed and signed in. For example, install [Claude Code](https://claude.com/product/claude-code) and run `claude auth login`, or install [Codex CLI](https://developers.openai.com/codex/cli) and run `codex login`.

[Provider setup](./docs/user/install.md#providers) has the steps for each agent. [Install Solvinn Code](./docs/user/install.md) covers the `t3` command, WSL, and the mobile app.

## "Wait, what are you selling me?"

Nothing. Solvinn Code is open source and drives the agents you already pay for. If it goes in a direction you don't like, you have everything you need to fork the source code and build the tool you want, under your own name and branding.

## Documentation

- [Install and first run](./docs/user/install.md)
- [Remote access from a phone or another machine](./docs/user/remote-access.md)
- [Permission modes](./docs/user/permission-modes.md)
- [Source control](./docs/user/source-control.md)
- [Connect outside agents over MCP](./docs/user/outside-agents.md)
- [FAQ](./docs/user/faq.md)

[All docs](./docs/README.md) has the full list.

## Contributing

We have limited review capacity. Small, focused fixes are the most likely to be merged. Features need an approved discussion first.

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) before you report a bug or open a pull request.
- Build from source with the [development runbook](./docs/operations/00_development.md#first-checkout). The [architecture overview](./docs/internals/01_architecture.md) explains how it works.

## License

The source code in this repository is licensed under the [MIT License](./LICENSE).

## Trademarks and forks

Solvinn Code is an independent project based on the MIT-licensed T3 Code source code. It is not affiliated with or endorsed by T3 Tools, Inc. See [TRADEMARK.md](./TRADEMARK.md) for T3 Tools' trademark policy.
