# Use other models in Codex

The Codex CLI and the Codex app both read `~/.codex/config.toml`. ModelGate adds itself there as a
provider and leaves your other Codex settings as they are.

## Steps

1. Install Codex first (`npm i -g @openai/codex`, or the Codex app).
2. Add a provider and models in ModelGate.
3. On the **Apps** page, press **Use ModelGate** on the Codex card.
4. Start Codex and pick a model with `/model`. Every model you added in ModelGate is listed.

**Show config file** opens the file ModelGate changed. **Back to OpenAI** restores the copy of
your own `config.toml` that ModelGate kept.
