# Changelog

## 1.0.1 (2026-12-14)

- Requests to OpenRouter now carry ModelGate's name and page address, so OpenRouter can list
  ModelGate in its app rankings. Nothing about you is added; a header you set on the provider
  yourself still wins.

Download: [ModelGate-1.0.1-arm64.dmg](https://github.com/zaynstackdev/ucc/releases/download/v1.0.1/ModelGate-1.0.1-arm64.dmg) · sha256 `183d171aef861be24ecfc194a642fae8f9ba1e796a099cf8e7eb3f32a2d0c08d`

## 1.0.0 (2026-12-14): Any model, inside Claude

First public release.

- 58 providers to pick from, including a custom one for any Anthropic- or OpenAI-style address.
- Translation between Anthropic's and OpenAI's formats, with streaming and tool calls.
- Pick models from a provider's list, test them first, and set a default for Opus, Sonnet and Haiku.
- One-click connect for Claude Desktop and Codex; `export` lines for Claude Code in a terminal.
- Several keys per provider, used in turn when one runs out or is rate-limited.
- Activity page (kept in memory only), five themes.

Download: [ModelGate-1.0.0-arm64.dmg](https://github.com/zaynstackdev/ucc/releases/download/v1.0.0/ModelGate-1.0.0-arm64.dmg) · sha256 `d83809b558553d80a8d188c2d6b7768942161b4200e5ad54e41e9d1c9ce074f9`
