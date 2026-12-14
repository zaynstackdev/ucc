<div align="center">

<img src="assets/icon.png" alt="ModelGate icon" width="112">

# ucc: use any model in Claude Code

**ModelGate** is a free Mac app that lets **Claude Code**, **Claude Desktop** and **Codex** use
**OpenRouter, DeepSeek, Groq, NVIDIA NIM, Ollama, LM Studio** or any other API key.
One small gateway on your Mac. No terminal setup, no Python, no Docker.

[![Download for Mac](https://img.shields.io/badge/Download-ModelGate_1.0.0_for_Mac-6fa8ff?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/zaynstackdev/ucc/releases/latest/download/ModelGate-1.0.0-arm64.dmg)
[![Latest release](https://img.shields.io/github/v/release/zaynstackdev/ucc?style=for-the-badge&color=2b3448)](https://github.com/zaynstackdev/ucc/releases)
[![macOS 13+](https://img.shields.io/badge/macOS-13%2B_·_Apple_Silicon-2b3448?style=for-the-badge)](#requirements)
[![Free](https://img.shields.io/badge/price-free-5fd08a?style=for-the-badge)](#is-it-free)

[Download](#download) · [Quick start](#quick-start) · [Claude Code](docs/claude-code.md) · [Claude Desktop](docs/claude-desktop.md) · [Codex](docs/codex.md) · [Providers](docs/providers.md) · [Try it in your browser](https://zaynstack.com/apps/modelgate/#try)

<img src="assets/gateway.png" alt="ModelGate's Gateway page: ModelGate in the middle, providers around it, and the three setup steps" width="820">

</div>

## What it does

Claude Code and Claude Desktop talk to Anthropic's API. ModelGate runs a gateway on
`127.0.0.1` that speaks that same API, and sends each request to the provider and model **you**
picked:

- **Anthropic-format providers** (DeepSeek, Anthropic, Token Harbor) are passed straight through.
- **OpenAI-format providers** (OpenRouter, Groq, NVIDIA NIM, OpenAI, Gemini, Mistral, Together,
  Fireworks, Ollama, LM Studio, llama.cpp and more) are translated both ways, **streaming and tool
  calls included**, so Claude Code's edits and commands keep working.
- **58 providers** to pick from, plus **Custom** for any Anthropic- or OpenAI-style URL.
- **Pick models from a searchable list and test each one** before you add it.
- **Several keys per provider:** when one runs out of credit or hits a rate limit, ModelGate moves to the next.
- **One-click connect** for Claude Desktop and Codex, and five `export` lines for Claude Code in a terminal.
- **Activity page:** every request with model, provider, tokens, time and status. Prompts and replies are never stored.

| Providers | Models | Apps |
|---|---|---|
| <img src="assets/providers.png" alt="Providers page with provider cards" width="270"> | <img src="assets/models.png" alt="Models page with Test and Make Default" width="270"> | <img src="assets/apps.png" alt="Apps page: Claude, a DualApp copy and Codex" width="270"> |

## Download

**[⬇ ModelGate-1.0.0-arm64.dmg](https://github.com/zaynstackdev/ucc/releases/latest/download/ModelGate-1.0.0-arm64.dmg)** (12.6 MB),
signed with a Developer ID and notarized by Apple. Also on
[zaynstack.com](https://zaynstack.com/apps/modelgate/download/).

```text
sha256  d83809b558553d80a8d188c2d6b7768942161b4200e5ad54e41e9d1c9ce074f9  ModelGate-1.0.0-arm64.dmg
```

| Platform | Status |
|---|---|
| macOS 13+, Apple Silicon | ✅ Available |
| macOS, Intel | Not available |
| Windows | Not available yet |
| Linux | Not available yet |

Need Windows or Linux? Say so in [Discussions](https://github.com/zaynstackdev/ucc/discussions) or an [issue](https://github.com/zaynstackdev/ucc/issues), so we know how many people want it.

## Quick start

1. **Install.** Open the DMG and drag ModelGate into Applications. The gateway starts on `127.0.0.1:8787`.
2. **Add a provider.** Providers › Add Provider, pick yours (OpenRouter, DeepSeek, Groq…) and paste its
   API key. Ollama, LM Studio and llama.cpp need no key. Keys go into your Mac's Keychain.
3. **Add models.** On the provider's card press **Models**, tick the ones you want, press
   **Test selected**, untick any that fail, then save. Choose a default for Opus, Sonnet and Haiku.
4. **Connect an app.**
   - **Claude Code:** copy the five `export` lines from the Gateway page into your shell. [Guide](docs/claude-code.md)
   - **Claude Desktop:** Apps › **Use ModelGate**, then restart Claude. [Guide](docs/claude-desktop.md)
   - **Codex:** Apps › Codex › **Use ModelGate**. [Guide](docs/codex.md)

Your models now show up in Claude's model picker and in Codex's `/model` list.

```bash
# What the Gateway page gives you (your token and model names differ)
export ANTHROPIC_BASE_URL=http://127.0.0.1:8787
export ANTHROPIC_AUTH_TOKEN=<your gateway token>
export ANTHROPIC_DEFAULT_OPUS_MODEL=claude-mg-…
export ANTHROPIC_DEFAULT_SONNET_MODEL=claude-mg-…
export ANTHROPIC_DEFAULT_HAIKU_MODEL=claude-mg-…
claude
```

## Keep your normal Claude too

Connecting your main Claude Desktop switches it to your providers until you press
**Back to Claude Account**. To use both at once, make a second Claude with
[DualApp](https://zaynstack.com/apps/dualapp/) (New Instance › Claude) and connect only the copy:
your normal Claude stays signed in to your account.

## Requirements

- macOS 13 Ventura or later, Apple Silicon (M1 or newer)
- An API key for a provider, or a local model server (Ollama, LM Studio, llama.cpp)
- Claude Code, Claude Desktop or Codex

## FAQ

### Is it free?
Yes. There is nothing to buy in ModelGate. Providers bill you directly for the models you use,
under their own prices; local models cost nothing extra.

### Does every model work with Claude Code?
Models that handle tool calls well work best. Anthropic says it doesn't support routing Claude Code
to non-Claude models, so some features may not work with every model. Use **Test** on the Models
page, and check the Activity page when something fails.

### Where is the source code?
This repository has the downloads, guides and release notes. ModelGate's source code isn't
published here.

### What does ModelGate send, and where?
Requests go only to the providers you add, with your keys, when a connected app sends them (and
when you list or test models). No account, analytics, crash reporting or update check. The gateway
listens on `127.0.0.1` only and every request must carry the gateway's own token. Full policy:
[zaynstack.com/apps/modelgate/privacy](https://zaynstack.com/apps/modelgate/privacy/).

### Is this made by Anthropic or OpenAI?
No. ModelGate is made by [ZaynStack](https://zaynstack.com) and isn't endorsed by Anthropic, OpenAI
or any provider it connects to. Claude is a trademark of Anthropic; provider names and logos belong
to their owners.

More: [troubleshooting](docs/troubleshooting.md) · [support](https://zaynstack.com/apps/modelgate/support/) · [changelog](CHANGELOG.md)

## Feedback

Found a bug or want a provider added? [Open an issue](https://github.com/zaynstackdev/ucc/issues/new/choose).
If ModelGate is useful to you, a ⭐ helps other people find it.

## Licence

ModelGate is free to download and use under its [terms](https://zaynstack.com/apps/modelgate/terms/).
The guides and images in this repository are © ZaynStack. Third-party notices: [NOTICES.md](NOTICES.md).
