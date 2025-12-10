# Architecture & Integration Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Resumify AI App                         │
│                      (React + Vite)                         │
└────────────────────┬────────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
┌───────▼────────────┐    ┌──────▼──────────────┐
│   App.tsx          │    │ ProviderSelector.tsx│
│ (Main Component)   │    │ (Configuration UI)  │
└────────┬───────────┘    └──────┬──────────────┘
         │                       │
         │       ┌───────────────┘
         │       │
         └───────┼───────────────────────────────┐
                 │                               │
         ┌───────▼──────────────────────────┐    │
         │   geminiService.ts               │    │
         │  (Main Service Logic)            │    │
         │                                  │    │
         │  Functions:                      │    │
         │  - parseResumeText()             │    │
         │  - optimizeResume()              │    │
         │  - generateCoverLetter()         │    │
         │  - calculateATSScore()           │    │
         │  - enhanceSentence()             │    │
         │  - getAIResponse()  ◄────────────┘    │
         │  - getAvailableProviders()            │
         │  - getConfiguredProviders()           │
         │  - parseResumeTextWithFallback()      │
         │                                       │
         └───────┬──────────────────────────────┘
                 │
         ┌───────▼─────────────────────────────┐
         │     apiProviders.ts                 │
         │  (14 Provider Adapters)             │
         │                                     │
         │  ✓ callGemini()                     │
         │  ✓ callOpenAI()                     │
         │  ✓ callClaude()                     │
         │  ✓ callGroq()                       │
         │  ✓ callCohere()                     │
         │  ✓ callMistral()                    │
         │  ✓ callHuggingFace()                │
         │  ✓ callTogetherAI()                 │
         │  ✓ callReplicate()                  │
         │  ✓ callAzureOpenAI()                │
         │  ✓ callPerplexity()                 │
         │  ✓ callFireworks()                  │
         │  ✓ callOctoAI()                     │
         │  ✓ callAlephAlpha()                 │
         │                                     │
         │  Provider Registry:                 │
         │  - getAvailableProviders()          │
         │  - getProviderModels()              │
         │                                     │
         └───────┬─────────────────────────────┘
                 │
    ┌────────────┴────────────────────────────────────┐
    │                                                 │
    ▼                                                 ▼
   REST APIs                                    Environment
   (HTTP)                                       Variables
   
┌─────────────┬───────────┬──────────┬──────────┐
│  Gemini     │  OpenAI   │ Claude   │  Groq    │
│  API        │  API      │  API     │  API     │
└─────────────┴───────────┴──────────┴──────────┘
   │              │          │          │
   │              │          │          │
┌──▼──────────────▼──────────▼──────────▼──────┐
│                                              │
│         External LLM Services               │
│                                              │
│  • Gemini                  • Azure OpenAI    │
│  • OpenAI (GPT-4, etc)    • Perplexity      │
│  • Anthropic (Claude)     • Fireworks       │
│  • Groq                   • OctoAI          │
│  • Cohere                 • Aleph Alpha     │
│  • Mistral                • Replicate       │
│  • Hugging Face           • Together AI     │
│                                              │
└──────────────────────────────────────────────┘
```

---

## Provider Decision Tree

```
                        Choose Provider
                              │
                ┌─────────────┼─────────────┐
                │             │             │
            Free?         Quality        Speed?
            Yes/No?       Important?
              │             │             │
        ┌─────┴─────┐       │    ┌────────┴────────┐
       Yes          No      │   Yes                No
        │            │      │    │                 │
        │       ┌─────┴──────┼────┴────────────┐   │
        │       │            │                │   │
        │   OpenAI,      OpenAI,         Groq,│   │
        │   Claude,       Claude        Fireworks │
        │   Azure         Azure              │   │
        │                                     │   │
        │       Budget?                      │   │
        │         │                          │   │
        │    ┌────┴────┐                     │   │
        │   Low   Medium/High               │   │
        │    │         │                     │   │
      Gemini Cohere,   Gemini,          Replicate
           Mistral    OpenAI              (Special)
             Together

Recommendation Flow:
┌──────────────────────────────────────────┐
│ I want FREE tier          → Gemini        │
│ I want BEST QUALITY       → OpenAI        │
│ I want SPEED              → Groq          │
│ I want CHEAPEST           → Mistral       │
│ I want ENTERPRISE         → Azure OpenAI  │
│ I want REASONING          → Claude        │
│ I want EVERYTHING         → Add 3-4       │
└──────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
User Input (Resume Text)
        │
        ▼
    parseResumeText()
        │
        ├─ Check provider: process.env.AI_PROVIDER
        ├─ Check model: process.env.AI_MODEL
        │
        ▼
    getAIResponse()
        │
        ├─ Switch on provider
        │   ├─ 'gemini'    → callGemini()
        │   ├─ 'openai'    → callOpenAI()
        │   ├─ 'claude'    → callClaude()
        │   ├─ 'groq'      → callGroq()
        │   ├─ 'cohere'    → callCohere()
        │   ├─ 'mistral'   → callMistral()
        │   ├─ ...
        │   └─ 'alephalpha'→ callAlephAlpha()
        │
        ▼
    Provider Adapter
        │
        ├─ Validate API Key
        ├─ Format request
        ├─ Call provider API
        ├─ Parse response
        ├─ Extract JSON
        └─ Return JSON
        │
        ▼
    cleanData()
        │
        ├─ Remove nulls
        ├─ Remove undefined
        ├─ Clean strings
        └─ Validate structure
        │
        ▼
    Structured Resume Data
        {
          fullName: "...",
          experience: [...],
          education: [...],
          ...
        }
```

---

## Fallback System Architecture

```
parseResumeTextWithFallback(text, ['groq', 'openai', 'gemini'])
        │
        ▼
    Try Provider 1: Groq
        │
        ├─ Success? ──► Return Resume Data
        │
        └─ Fail? ──► Log warning
                    │
                    ▼
                Try Provider 2: OpenAI
                    │
                    ├─ Success? ──► Return Resume Data
                    │
                    └─ Fail? ──► Log warning
                                │
                                ▼
                            Try Provider 3: Gemini
                                │
                                ├─ Success? ──► Return Resume Data
                                │
                                └─ Fail? ──► Throw Error
                                    "All providers failed: groq, openai, gemini"
```

---

## Component Hierarchy

```
App.tsx (Main)
  │
  ├─ ResumeForm.tsx
  │   └─ Input form for resume data
  │
  ├─ ResumeTemplates.tsx
  │   └─ Preview of formatted resume
  │
  ├─ CoverLetterTemplates.tsx
  │   └─ Preview of cover letter
  │
  ├─ ProviderSelector.tsx
  │   ├─ Provider selection UI
  │   ├─ Status display
  │   └─ Configuration options
  │
  ├─ AdUnit.tsx
  │   └─ Google AdSense unit
  │
  └─ Other UI Components
```

---

## Configuration Layers

```
┌──────────────────────────────────────────────┐
│  process.env.AI_PROVIDER = 'gemini'          │
│  process.env.AI_MODEL = 'gemini-2.5-flash'   │
│                                              │
│  Available at:                               │
│  1. Runtime (memory)                         │
│  2. .env.local (local dev)                   │
│  3. System env vars (prod)                   │
│  4. CI/CD secrets (deployment)               │
│                                              │
│  Priority: Runtime > Local > System > CI/CD  │
└──────────────────────────────────────────────┘
```

---

## Request/Response Format

```
REQUEST TO PROVIDER
═════════════════════════════════════════════════

{
  model: "gemini-2.5-flash",
  messages: [
    { role: "system", content: "You are..." },
    { role: "user", content: "Parse this..." }
  ],
  temperature: 0.7,
  max_tokens: 2048,
  response_format: { type: "json_object" }
}

RESPONSE FROM PROVIDER
═════════════════════════════════════════════════

{
  choices: [{
    message: {
      content: JSON.stringify({
        fullName: "John Doe",
        jobTitle: "Software Engineer",
        contact: { ... },
        experience: [ ... ],
        ...
      })
    }
  }]
}

PROCESSED OUTPUT
═════════════════════════════════════════════════

ResumeData {
  fullName: "John Doe",
  jobTitle: "Software Engineer",
  contact: { ... },
  experience: [ ... ],
  education: [ ... ],
  skills: [ ... ]
}
```

---

## Error Handling Flow

```
Call Provider API
        │
        ├─ Network Error? ──► "Unable to reach provider"
        │
        ├─ Auth Error? ──► "API key invalid or expired"
        │
        ├─ Rate Limit? ──► "Too many requests"
        │
        ├─ Invalid JSON? ──► "Provider returned invalid JSON"
        │
        ├─ Missing Fields? ──► "Response missing required fields"
        │
        ├─ Timeout? ──► "Provider response timeout"
        │
        └─ Success? ──► Parse and return data
                       │
                       ├─ Validate response
                       ├─ Clean data
                       └─ Return structured data
```

---

## Setup Workflow

```
1. NEW USER
   │
   ├─ Read QUICK_REFERENCE.md
   │
   ├─ Choose Provider
   │   ├─ Free? → Gemini
   │   ├─ Quality? → OpenAI
   │   └─ Speed? → Groq
   │
   ├─ Get API Key
   │   └─ Visit provider URL
   │
   ├─ Add to .env.local
   │   └─ PROVIDER_API_KEY=xxx
   │       AI_PROVIDER=provider
   │
   ├─ Restart Dev Server
   │   └─ npm run dev
   │
   ├─ Test with Resume
   │   └─ Paste resume text
   │
   └─ Success! 🎉


2. PRODUCTION DEPLOYMENT
   │
   ├─ Choose Enterprise Provider
   │   └─ Azure OpenAI or similar
   │
   ├─ Set Up Environment Variables
   │   └─ Via platform secrets/env manager
   │
   ├─ Build for Production
   │   └─ npm run build
   │
   ├─ Deploy to Hosting
   │   └─ Deploy dist/ folder
   │
   ├─ Monitor Usage
   │   └─ Set spending alerts
   │
   └─ Maintain Security
       └─ Rotate keys regularly
```

---

## Types & Interfaces

```typescript
// LLMProvider Type
type LLMProvider = 
  | 'gemini'
  | 'openai'
  | 'claude'
  | 'groq'
  | 'cohere'
  | 'mistral'
  | 'huggingface'
  | 'together'
  | 'replicate'
  | 'azure'
  | 'perplexity'
  | 'fireworks'
  | 'octoai'
  | 'alephalpha';

// Provider Registry Type
interface ProviderRegistry {
  [key: string]: {
    name: string;
    models: string[];
  };
}

// Resume Data Type
interface ResumeData {
  fullName: string;
  jobTitle: string;
  contact: ContactInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  languages: Language[];
  projects: Project[];
  certifications: Certification[];
  customSections?: CustomSection[];
  warnings?: string[];
  orderedSections?: string[];
}
```

---

## Performance Metrics

```
Provider Selection Priority:

SPEED (Response Time)
1. Groq         - 0.5 sec   ⚡⚡⚡
2. Mistral      - 1.2 sec   ⚡⚡
3. Gemini       - 2.0 sec   ⚡⚡
4. OpenAI       - 2.5 sec   ⚡⚡
5. Claude       - 3.0 sec   ⚡

COST (per 1M tokens)
1. Groq         - $0.10
2. Mistral      - $0.14
3. Cohere       - $0.50
4. Gemini       - Free→$0.075
5. OpenAI GPT4o - $5.00

QUALITY
1. OpenAI GPT-4o - ⭐⭐⭐⭐⭐
2. Claude 3.5    - ⭐⭐⭐⭐⭐
3. Gemini 2.5    - ⭐⭐⭐⭐⭐
4. Mistral       - ⭐⭐⭐⭐
5. Groq          - ⭐⭐⭐⭐
```

---

## Deployment Topology

```
Development
    │
    ├─ .env.local (local keys)
    ├─ localhost:3000
    └─ npm run dev

Production
    │
    ├─ Environment Variables (platform secrets)
    ├─ Production API Keys
    ├─ Vercel / Netlify / AWS
    └─ npm run build → deploy dist/

Enterprise
    │
    ├─ Azure OpenAI / Corporate VPN
    ├─ API Gateway / Rate Limiter
    ├─ Load Balancer
    ├─ Multiple Providers (Failover)
    └─ Monitoring & Alerts
```

---

**Last Updated**: December 6, 2025
