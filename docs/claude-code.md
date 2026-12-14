# Use any model in Claude Code with ModelGate

Claude Code reads its API address and key from environment variables. ModelGate gives you the
right ones on its Gateway page.

## Steps

1. Add a provider and at least one model in ModelGate ([quick start](../README.md#quick-start)).
2. On the Models page, choose the default model for **Opus**, **Sonnet** and **Haiku**. Claude Code
   asks for these families by name.
3. Open the **Gateway** page and press **Copy** under *Claude Code in a terminal*.
4. Paste the lines into your shell, or into a project's `.envrc`, then start `claude`:

```bash
export ANTHROPIC_BASE_URL=http://127.0.0.1:8787
export ANTHROPIC_AUTH_TOKEN=<your gateway token>
export ANTHROPIC_DEFAULT_OPUS_MODEL=claude-mg-…
export ANTHROPIC_DEFAULT_SONNET_MODEL=claude-mg-…
export ANTHROPIC_DEFAULT_HAIKU_MODEL=claude-mg-…
claude
```

5. Run `/model` in Claude Code to switch between your models. Every model you added is listed.

## Notes

- The token is ModelGate's own token, not your provider key. Your provider keys stay in the
  Keychain and never leave ModelGate except to that provider. **New** on the Gateway page makes a
  new token; paste the new lines afterwards.
- If you changed the port on the Gateway page, the `ANTHROPIC_BASE_URL` line changes too.
- Claude Code inside a [DualApp](https://zaynstack.com/apps/dualapp/) copy of Claude that is
  connected to ModelGate gets these settings automatically.
- To go back to Anthropic, open a new shell without these lines (or `unset` them).
- Anthropic says it doesn't support routing Claude Code to non-Claude models, so some features may
  not work with every model. Models that handle tool calls well work best.

Doing it without ModelGate (one provider, by hand): see
[Use Claude Code with OpenRouter](https://zaynstack.com/blog/how-to/use-claude-code-with-openrouter/).
