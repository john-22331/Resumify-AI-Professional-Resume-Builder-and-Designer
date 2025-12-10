# Quick Reference - API Providers

## 🚀 One-Minute Setup

### Step 1: Pick a Provider
- **Free**: Gemini
- **Best Quality**: OpenAI (GPT-4o)
- **Fastest**: Groq
- **Cheapest**: Mistral, Together AI

### Step 2: Get API Key
Visit one of these URLs:
- Gemini: https://makersuite.google.com/app/apikey
- OpenAI: https://platform.openai.com/api-keys
- Claude: https://console.anthropic.com/
- Groq: https://console.groq.com/
- Cohere: https://dashboard.cohere.com/
- Mistral: https://console.mistral.ai/
- Together AI: https://api.together.xyz/
- Hugging Face: https://huggingface.co/settings/tokens
- Replicate: https://replicate.com/account/api-tokens
- Azure: https://portal.azure.com/
- Perplexity: https://www.perplexity.ai/
- Fireworks: https://fireworks.ai/
- OctoAI: https://octoai.cloud/
- Aleph Alpha: https://app.aleph-alpha.com/

### Step 3: Add to .env.local
```env
GEMINI_API_KEY=your_key_here
AI_PROVIDER=gemini
AI_MODEL=gemini-2.5-flash
```

### Step 4: Start Dev Server
```bash
npm run dev
```

---

## 📋 All Providers at a Glance

| Provider | Get Key Link | Env Variable | Speed | Cost | Quality |
|----------|--------------|--------------|-------|------|---------|
| **Gemini** | makersuite.google.com | GEMINI_API_KEY | ⚡⚡ | $ | ⭐⭐⭐⭐⭐ |
| **OpenAI** | platform.openai.com | OPENAI_API_KEY | ⚡⚡ | $$$ | ⭐⭐⭐⭐⭐ |
| **Claude** | console.anthropic.com | CLAUDE_API_KEY | ⚡ | $$$ | ⭐⭐⭐⭐⭐ |
| **Groq** | console.groq.com | GROQ_API_KEY | ⚡⚡⚡ | $$ | ⭐⭐⭐⭐ |
| **Cohere** | dashboard.cohere.com | COHERE_API_KEY | ⚡⚡ | $$ | ⭐⭐⭐⭐ |
| **Mistral** | console.mistral.ai | MISTRAL_API_KEY | ⚡⚡ | $ | ⭐⭐⭐⭐ |
| **Hugging Face** | huggingface.co | HUGGINGFACE_API_KEY | ⚡⚡ | $ | ⭐⭐⭐ |
| **Together AI** | api.together.xyz | TOGETHER_API_KEY | ⚡⚡⚡ | $ | ⭐⭐⭐ |
| **Replicate** | replicate.com | REPLICATE_API_KEY | ⚡ | $$ | ⭐⭐⭐⭐ |
| **Azure OpenAI** | portal.azure.com | AZURE_OPENAI_API_KEY | ⚡⚡ | $$$ | ⭐⭐⭐⭐⭐ |
| **Perplexity** | perplexity.ai | PERPLEXITY_API_KEY | ⚡⚡ | $$$ | ⭐⭐⭐⭐ |
| **Fireworks** | fireworks.ai | FIREWORKS_API_KEY | ⚡⚡⚡ | $ | ⭐⭐⭐⭐ |
| **OctoAI** | octoai.cloud | OCTOAI_API_KEY | ⚡⚡ | $ | ⭐⭐⭐⭐ |
| **Aleph Alpha** | aleph-alpha.com | ALEPH_ALPHA_API_KEY | ⚡⚡ | $$ | ⭐⭐⭐⭐ |

---

## 🔧 Configuration Examples

### Using Gemini (Default)
```env
GEMINI_API_KEY=your_key
AI_PROVIDER=gemini
```

### Using OpenAI
```env
OPENAI_API_KEY=sk-...
AI_PROVIDER=openai
AI_MODEL=gpt-4o
```

### Using Claude
```env
CLAUDE_API_KEY=sk-ant-...
AI_PROVIDER=claude
AI_MODEL=claude-3-5-sonnet-20240620
```

### Using Groq (Fast)
```env
GROQ_API_KEY=gsk_...
AI_PROVIDER=groq
AI_MODEL=mixtral-8x7b-32768
```

### Using Azure OpenAI
```env
AZURE_OPENAI_API_KEY=your_key
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_DEPLOYMENT=gpt-4
AI_PROVIDER=azure
```

### Using Multiple Providers (Fallback)
```env
# Primary
GEMINI_API_KEY=key1
AI_PROVIDER=gemini

# Backups (auto-fallback if primary fails)
OPENAI_API_KEY=key2
CLAUDE_API_KEY=key3
GROQ_API_KEY=key4
```

---

## 💻 Code Examples

### Parse Resume with Default Provider
```typescript
import { parseResumeText } from './services/geminiService';

const resume = await parseResumeText(userText);
```

### Parse with Automatic Fallback
```typescript
import { parseResumeTextWithFallback } from './services/geminiService';

const resume = await parseResumeTextWithFallback(userText);
```

### Parse with Specific Provider Order
```typescript
const resume = await parseResumeTextWithFallback(
  userText, 
  ['openai', 'claude', 'gemini']
);
```

### Check Configured Providers
```typescript
import { getConfiguredProviders } from './services/geminiService';

const providers = getConfiguredProviders();
console.log(providers); // e.g. ['gemini', 'openai']
```

---

## ⚡ Performance Rankings

### Fastest (Response Time)
1. **Groq** - 0.5 sec
2. **Mistral** - 1.2 sec
3. **Gemini** - 2.0 sec
4. **OpenAI** - 2.5 sec
5. **Claude** - 3.0 sec

### Cheapest (per 1M tokens)
1. **Groq** - $0.10
2. **Mistral** - $0.14
3. **Cohere** - $0.50
4. **Gemini** - Free (then $0.075)
5. **OpenAI GPT-4o** - $5.00

### Best Quality
1. **OpenAI GPT-4o** - Most capable
2. **Claude 3.5** - Best reasoning
3. **Gemini 2.5** - Great all-around
4. **Groq** - Good for speed
5. **Mistral** - Solid performance

---

## 🆘 Troubleshooting Quick Fix

### "API Key is missing"
```
Solution: Add key to .env.local and restart dev server
```

### "No response from provider"
```
Solution: Check API status page, might be down
```

### "Rate limit exceeded"
```
Solution: Wait a minute or upgrade API plan
```

### "Invalid JSON response"
```
Solution: Try different provider or check logs
```

### Provider not configured?
```
Use fallback: parseResumeTextWithFallback(text)
```

---

## 📊 Provider Selection Guide

**I want...**
- **Free tier** → Use Gemini
- **Best quality** → Use OpenAI GPT-4o
- **Speed** → Use Groq
- **Cheap** → Use Mistral or Together AI
- **Open source** → Use Hugging Face
- **Enterprise** → Use Azure OpenAI or Claude
- **Reliable** → Use OpenAI or Claude + Groq fallback

---

## 🔗 Important Links

### Documentation
- Full Guide: `API_INTEGRATION_GUIDE.md`
- Summary: `PROVIDER_INTEGRATION_SUMMARY.md`
- This file: `QUICK_REFERENCE.md`

### Configuration
- Template: `.env.example`
- Your settings: `.env.local`

### Source Code
- Providers: `services/apiProviders.ts`
- Main service: `services/geminiService.ts`
- UI Component: `components/ProviderSelector.tsx`

---

## 💡 Pro Tips

1. **Use Gemini to start** - Free tier available
2. **Set up backups** - Never rely on one provider
3. **Test with simple text first** - Verify setup works
4. **Monitor spending** - Set alerts in provider dashboards
5. **Use environment variables** - Never hardcode keys
6. **Rotate keys regularly** - Every 90 days
7. **Check logs** - Browser console shows errors

---

## 🎯 Recommended Setups

### Minimum (Free)
```env
GEMINI_API_KEY=your_key
AI_PROVIDER=gemini
```

### Standard (Production)
```env
OPENAI_API_KEY=sk-...
AI_PROVIDER=openai

# Fallback
GEMINI_API_KEY=your_key
```

### Premium (Enterprise)
```env
AZURE_OPENAI_API_KEY=key
AZURE_OPENAI_ENDPOINT=https://...
AI_PROVIDER=azure

# Fallbacks
OPENAI_API_KEY=sk-...
CLAUDE_API_KEY=sk-ant-...
```

### Fast & Cheap
```env
GROQ_API_KEY=gsk_...
AI_PROVIDER=groq

# Fallback
MISTRAL_API_KEY=key
```

---

**Last Updated**: December 6, 2025
