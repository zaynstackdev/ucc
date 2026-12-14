# Providers

ModelGate has 58 providers to pick from. The list only fills in the address and format for you;
**Custom** takes any Anthropic- or OpenAI-style URL.

| Kind | Providers |
|---|---|
| Anthropic format (passed through) | Token Harbor, Anthropic, DeepSeek |
| Routers and gateways | OpenRouter, Vercel AI Gateway, Kilo.ai, ZenMux, TokenRouter, OrcaRouter, Hugging Face, Opper, and others |
| Model makers | OpenAI, Google Gemini, xAI (Grok), Mistral, Mistral Codestral, Kimi API, Kimi Code, MiniMax, Z.ai API, Z.ai Coding Plan, Alibaba Cloud (Qwen), QwenCloud plans, Cohere, Poolside AI |
| Fast inference | Groq, Cerebras, SambaNova, NVIDIA NIM, Together AI, Fireworks AI, DeepInfra, SiliconFlow, Novita AI, Nebius Token Factory, Chutes, Featherless AI, Scaleway, Lightning AI, Atlas Cloud, W&B Inference, and others |
| Cloud | Amazon Bedrock, Ollama Cloud |
| On your Mac (no key) | Ollama, LM Studio, llama.cpp |
| Anything else | Custom |

## Keys

- Keys are saved in your Mac's Keychain, never in a settings file.
- Add more than one key to a provider. When a key runs out of credit or is rate-limited (401, 402,
  403, 429 or a quota error), ModelGate moves on to the next key. It never switches in the middle of
  a reply.

## Local models

Start Ollama, LM Studio or llama.cpp first, then add it in ModelGate. No key is needed. Pick a model
that supports tool calls for Claude Code.

Missing a provider? [Open an issue](https://github.com/zaynstackdev/ucc/issues/new/choose) or use **Custom**.
