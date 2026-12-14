# Troubleshooting

Start with ModelGate's **Activity** page: each request shows the time, the model, the provider,
the tokens, how long it took and the status or error.

| You see | What it usually means | Try |
|---|---|---|
| "No API key saved" | The provider has no key yet | Edit the provider and paste its key |
| 401 or 403 | The key is wrong, or has no access to that model | Check the key on the provider's site; pick another model |
| 402 or a quota message | The key ran out of credit | Add credit, or add a second key |
| 429 | Rate limit | Wait, add a second key, or pick another model |
| "Upstream request failed" for a local model | Ollama / LM Studio / llama.cpp isn't running | Start it, then press **Test** |
| Claude still uses your Claude account | Claude wasn't restarted | Quit Claude fully and reopen it |
| Claude Code ignores ModelGate | The `export` lines aren't in this shell | Paste them again, or check `echo $ANTHROPIC_BASE_URL` |
| A model fails **Test** | No access, no chat support, or rate limit | Use **Untick failed** and pick another |

The Gateway page shows whether the gateway is on and which port it listens on.

Still stuck? [Open an issue](https://github.com/zaynstackdev/ucc/issues/new/choose) with the
error from the Activity page (never paste a key), or write to hello@zaynstack.com.
