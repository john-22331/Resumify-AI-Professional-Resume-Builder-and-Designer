# Resumify AI - Complete API Configuration Guide

## Supported LLM Providers

Resumify AI now supports **14 different AI/LLM providers**. Configure any of them by setting environment variables.

### 1. **Google Gemini** (Default)
```env
GEMINI_API_KEY=your_gemini_api_key
AI_PROVIDER=gemini
AI_MODEL=gemini-2.5-flash  # or gemini-2.0-pro, gemini-1.5-pro
```
- **Status**: ✅ Native SDK Support
- **Models**: gemini-2.5-flash, gemini-2.0-pro, gemini-1.5-pro
- **Get Key**: https://makersuite.google.com/app/apikey

### 2. **OpenAI**
```env
OPENAI_API_KEY=your_openai_api_key
AI_PROVIDER=openai
AI_MODEL=gpt-4o  # or gpt-4-turbo, gpt-4
```
- **Status**: ✅ REST API
- **Models**: gpt-4o, gpt-4-turbo, gpt-4, gpt-3.5-turbo
- **Get Key**: https://platform.openai.com/api-keys

### 3. **Anthropic Claude**
```env
CLAUDE_API_KEY=your_claude_api_key
AI_PROVIDER=claude
AI_MODEL=claude-3-5-sonnet-20240620
```
- **Status**: ✅ REST API
- **Models**: claude-3-5-sonnet-20240620, claude-3-opus-20240229, claude-3-haiku-20240307
- **Get Key**: https://console.anthropic.com/

### 4. **Groq** (Fast Inference)
```env
GROQ_API_KEY=your_groq_api_key
AI_PROVIDER=groq
AI_MODEL=mixtral-8x7b-32768
```
- **Status**: ✅ REST API
- **Models**: mixtral-8x7b-32768, llama2-70b-4096
- **Get Key**: https://console.groq.com/

### 5. **Cohere**
```env
COHERE_API_KEY=your_cohere_api_key
AI_PROVIDER=cohere
AI_MODEL=command-r-plus
```
- **Status**: ✅ REST API
- **Models**: command-r-plus, command-r, command
- **Get Key**: https://dashboard.cohere.com/

### 6. **Mistral AI**
```env
MISTRAL_API_KEY=your_mistral_api_key
AI_PROVIDER=mistral
AI_MODEL=mistral-large-latest
```
- **Status**: ✅ REST API
- **Models**: mistral-large-latest, mistral-medium-latest, mistral-small-latest
- **Get Key**: https://console.mistral.ai/

### 7. **Hugging Face Inference API**
```env
HUGGINGFACE_API_KEY=your_huggingface_api_key
AI_PROVIDER=huggingface
AI_MODEL=meta-llama/Llama-2-70b-chat-hf
```
- **Status**: ✅ REST API
- **Models**: meta-llama/Llama-2-70b-chat-hf, mistralai/Mistral-7B-Instruct-v0.1
- **Get Key**: https://huggingface.co/settings/tokens

### 8. **Together AI**
```env
TOGETHER_API_KEY=your_together_api_key
AI_PROVIDER=together
AI_MODEL=meta-llama/Llama-2-70b-chat-hf
```
- **Status**: ✅ REST API
- **Models**: meta-llama/Llama-2-70b-chat-hf, mistralai/Mistral-7B-Instruct-v0.1
- **Get Key**: https://api.together.xyz/

### 9. **Replicate**
```env
REPLICATE_API_KEY=your_replicate_api_key
AI_PROVIDER=replicate
AI_MODEL=meta/llama-2-70b-chat
```
- **Status**: ✅ REST API (with polling)
- **Models**: meta/llama-2-70b-chat, stability-ai/sdxl
- **Get Key**: https://replicate.com/account/api-tokens

### 10. **Azure OpenAI**
```env
AZURE_OPENAI_API_KEY=your_azure_api_key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_DEPLOYMENT=gpt-4
AI_PROVIDER=azure
AI_MODEL=gpt-4
```
- **Status**: ✅ REST API
- **Models**: gpt-4, gpt-3.5-turbo
- **Get Key**: https://portal.azure.com/

### 11. **Perplexity AI**
```env
PERPLEXITY_API_KEY=your_perplexity_api_key
AI_PROVIDER=perplexity
AI_MODEL=pplx-7b-online
```
- **Status**: ✅ REST API
- **Models**: pplx-7b-online, pplx-70b-online
- **Get Key**: https://www.perplexity.ai/

### 12. **Fireworks AI**
```env
FIREWORKS_API_KEY=your_fireworks_api_key
AI_PROVIDER=fireworks
AI_MODEL=accounts/fireworks/models/llama-v2-70b-chat
```
- **Status**: ✅ REST API
- **Models**: accounts/fireworks/models/llama-v2-70b-chat
- **Get Key**: https://fireworks.ai/

### 13. **OctoAI**
```env
OCTOAI_API_KEY=your_octoai_api_key
AI_PROVIDER=octoai
AI_MODEL=meta-llama-2-70b-chat-fp16
```
- **Status**: ✅ REST API
- **Models**: meta-llama-2-70b-chat-fp16
- **Get Key**: https://octoai.cloud/

### 14. **Aleph Alpha**
```env
ALEPH_ALPHA_API_KEY=your_alephalpha_api_key
AI_PROVIDER=alephalpha
AI_MODEL=luminous-supreme
```
- **Status**: ✅ REST API
- **Models**: luminous-supreme, luminous-extended
- **Get Key**: https://app.aleph-alpha.com/

---

## Usage Examples

### Setting Provider via Environment Variables

Update your `.env.local` file:

```env
# Primary Configuration
GEMINI_API_KEY=your_key_here
AI_PROVIDER=gemini
AI_MODEL=gemini-2.5-flash

# Optional: Fallback providers
OPENAI_API_KEY=your_openai_key
CLAUDE_API_KEY=your_claude_key
GROQ_API_KEY=your_groq_key
```

### Using in Code

```typescript
import { 
  parseResumeText, 
  getAvailableProviders,
  getConfiguredProviders,
  parseResumeTextWithFallback 
} from './services/geminiService';

// Get all available providers
const providers = getAvailableProviders();
console.log(providers);

// Get currently configured providers
const configured = getConfiguredProviders();
console.log(configured); // e.g., ['gemini', 'openai', 'claude']

// Use primary provider
const resume = await parseResumeText(userText);

// Use with automatic fallback
const resumeWithFallback = await parseResumeTextWithFallback(userText);

// Use specific provider order
const resumeCustom = await parseResumeTextWithFallback(userText, ['claude', 'openai', 'gemini']);
```

---

## Performance Comparison

| Provider | Speed | Cost | Quality | Reliability |
|----------|-------|------|---------|-------------|
| Groq | ⚡⚡⚡ | $$ | Good | High |
| OpenAI | ⚡⚡ | $$$ | Excellent | Very High |
| Gemini | ⚡⚡ | $$ | Excellent | Very High |
| Claude | ⚡ | $$$ | Excellent | Very High |
| Mistral | ⚡⚡ | $ | Good | High |
| Cohere | ⚡⚡ | $$ | Good | High |
| Together AI | ⚡⚡⚡ | $ | Good | High |
| Hugging Face | ⚡⚡ | $ | Good | Medium |

---

## Cost Estimation

### Free Tier Options
- **Google Gemini**: Free tier available (~15 requests/min)
- **Hugging Face**: Free tier available (rate limited)
- **Together AI**: Free credits available

### Recommended for Budget
- **Mistral**: $0.14 per 1M tokens (input)
- **Groq**: $0.10 per 1M tokens (very fast)
- **Together AI**: Competitive pricing + free credits

### Best Quality
- **OpenAI GPT-4o**: Most advanced, ~$5 per 1M tokens (input)
- **Claude 3.5 Sonnet**: Strong reasoning, ~$3 per 1M tokens (input)
- **Gemini 2.5 Flash**: Fast and capable, free tier available

---

## Setting Up Each Provider

### Quick Setup Script

```bash
# Clone the repo
git clone <repo-url>
cd resumify-ai

# Install dependencies
npm install

# Create .env.local with your primary provider
cp .env.local.example .env.local

# Edit .env.local with your API key
# Then start the dev server
npm run dev
```

### Multi-Provider Configuration

```env
# .env.local

# Primary Provider (Gemini - Free)
GEMINI_API_KEY=your_key
AI_PROVIDER=gemini

# Backup Providers (Optional)
OPENAI_API_KEY=your_key
CLAUDE_API_KEY=your_key
GROQ_API_KEY=your_key

# For Azure OpenAI
AZURE_OPENAI_API_KEY=your_key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_DEPLOYMENT=gpt-4
```

---

## Troubleshooting

### Provider Not Working?

1. **Check API Key**: Ensure key is valid and not expired
2. **Check Quota**: Verify you haven't exceeded rate limits
3. **Check Network**: Test connectivity to provider's API
4. **Check Logs**: Look for error messages in browser console

### Automatic Fallback

If primary provider fails, try fallback:

```typescript
try {
  const resume = await parseResumeText(text);
} catch (error) {
  // Automatically try other providers
  const resume = await parseResumeTextWithFallback(text, ['openai', 'claude']);
}
```

---

## Advanced Configuration

### Custom Model Selection

```typescript
process.env.AI_PROVIDER = 'openai';
process.env.AI_MODEL = 'gpt-4-turbo';

const resume = await parseResumeText(userText);
```

### Provider-Specific Options

Each provider has been optimized with:
- ✅ Error handling and validation
- ✅ JSON response formatting
- ✅ Token limit considerations (2048 max tokens typical)
- ✅ Temperature and sampling optimization
- ✅ Retry logic for failed requests

---

## Security Best Practices

1. **Never commit API keys** to version control
2. **Use `.env.local`** for local development
3. **Rotate keys regularly** if exposed
4. **Use environment variables** in production
5. **Monitor usage** to prevent unexpected bills
6. **Set spending limits** in provider dashboards

---

## Support & Documentation

- **Gemini**: https://ai.google.dev/
- **OpenAI**: https://platform.openai.com/docs
- **Claude**: https://docs.anthropic.com/
- **Groq**: https://console.groq.com/docs
- **Cohere**: https://docs.cohere.com/
- **Mistral**: https://docs.mistral.ai/
- **Together AI**: https://www.together.ai/

---

## Contributing

To add a new provider:

1. Create adapter function in `services/apiProviders.ts`
2. Add to `PROVIDER_REGISTRY`
3. Update `LLMProvider` type in `types.ts`
4. Add case in `getAIResponse()` switch statement
5. Document in this file
