# Use other models in Claude Desktop

ModelGate can point Claude Desktop at its gateway, so your providers' models appear in Claude's
model picker.

## Steps

1. Add a provider and models in ModelGate, and choose a default for Opus, Sonnet and Haiku.
2. Open the **Apps** page and press **Use ModelGate** on the Claude you want to switch.
3. Quit and reopen Claude. Apps read this when they start.
4. Pick your model in Claude's model picker.

**Back to Claude Account** undoes it: ModelGate keeps a copy of what was there and puts it back.
Restart Claude again afterwards.

## Keep your normal Claude signed in

The connected Claude uses your providers instead of your Claude account until you switch it back.
To have both:

1. Install [DualApp](https://zaynstack.com/apps/dualapp/) and make a second Claude
   (New Instance › Claude). The copy has its own settings.
2. It appears on ModelGate's Apps page as soon as it exists. Press **Use ModelGate** on the copy only.

Your main Claude stays on your account; the copy uses ModelGate.

## If a model doesn't answer

Open ModelGate's **Activity** page: every request shows the model, the provider and the error the
provider gave. See [troubleshooting](troubleshooting.md).
