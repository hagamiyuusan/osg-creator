# Open Lovable

Chat with AI to build React apps instantly. An example app made by the [Firecrawl](https://firecrawl.dev/?ref=open-lovable-github) team. For a complete cloud solution, check out [Lovable.dev](https://lovable.dev/) ❤️.

<img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmZtaHFleGRsMTNlaWNydGdianI4NGQ4dHhyZjB0d2VkcjRyeXBucCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ZFVLWMa6dVskQX0qu1/giphy.gif" alt="Open Lovable Demo" width="100%"/>

## Features

- 🚀 **Prompt Mode**: Generate React apps from text descriptions (no Firecrawl API needed)
- 🌐 **Clone Mode**: Scrape and recreate any website with custom styles (requires Firecrawl API)
- 🎨 **Brand Extension**: Extract brand styles from URLs and apply to new components
- ⚡ **Live Preview**: See your app in real-time with Vercel or E2B sandbox
- 💬 **Chat Interface**: Iterate and edit your app through conversation

## Usage Modes

| Mode | Input | Firecrawl API | Description |
|------|-------|---------------|-------------|
| **Prompt Mode** | Text description (e.g., "Build me a todo app") | ❌ Not needed | Generate from scratch based on your prompt |
| **Clone Mode** | URL (e.g., "stripe.com") | ✅ Required | Scrape and recreate the website |
| **Brand Extension** | URL + Instructions | ✅ Required | Extract brand styles and build something new |

## Setup

### 1. Clone & Install

```bash
git clone https://github.com/firecrawl/open-lovable.git
cd open-lovable
pnpm install  # or npm install / yarn install
```

### 2. Configure Environment

Create `.env.local` in the project root:

```env
# =================================================================
# FIRECRAWL API (Required for Clone Mode, optional for Prompt Mode)
# =================================================================
FIRECRAWL_API_KEY=your_firecrawl_api_key    # https://firecrawl.dev

# =================================================================
# AI PROVIDER - Need at least ONE of these
# =================================================================
GEMINI_API_KEY=your_gemini_api_key        # https://aistudio.google.com/app/apikey
ANTHROPIC_API_KEY=your_anthropic_api_key  # https://console.anthropic.com
OPENAI_API_KEY=your_openai_api_key        # https://platform.openai.com
GROQ_API_KEY=your_groq_api_key            # https://console.groq.com

# =================================================================
# SANDBOX PROVIDER - Choose ONE: Vercel (default) or E2B
# =================================================================
SANDBOX_PROVIDER=vercel  # or 'e2b'

# --- Option 1: Vercel Sandbox (recommended) ---
# Quick setup for development:
#   1. npm i -g vercel
#   2. vercel login
#   3. vercel link
#   4. vercel env pull (this auto-generates VERCEL_OIDC_TOKEN)

VERCEL_OIDC_TOKEN=auto_generated_by_vercel_env_pull

# For production (when OIDC unavailable):
# VERCEL_TEAM_ID=team_xxxxxxxxx      # Get from Vercel dashboard → Settings → General
# VERCEL_PROJECT_ID=prj_xxxxxxxxx    # Get from Vercel dashboard → Settings → General
# VERCEL_TOKEN=vercel_xxxxxxxxxxxx   # Create at https://vercel.com/account/tokens

# --- Option 2: E2B Sandbox ---
# E2B_API_KEY=your_e2b_api_key      # https://e2b.dev

# =================================================================
# FAST APPLY (Optional - for faster edits)
# =================================================================
# MORPH_API_KEY=your_morphllm_api_key    # https://morphllm.com/dashboard
```

### 3. Run

```bash
# Development (with hot reload)
pnpm dev

# Production
pnpm build && pnpm start
```

Open [http://localhost:3000](http://localhost:3000)

## Quick Start Examples

### Prompt Mode (No Firecrawl needed)
1. Open http://localhost:3000
2. Type: `"Build me a todo app with dark mode"`
3. Press Enter → Watch your app generate!

### Clone Mode (Requires Firecrawl API)
1. Open http://localhost:3000
2. Enter URL: `stripe.com`
3. Select a style (Glassmorphism, Dark Mode, etc.)
4. Press Enter → Watch the website get cloned!

## Troubleshooting

### SSL Error when installing packages
If you see `ERR_SSL_PACKET_LENGTH_TOO_LONG`, make sure you're running the latest build:
```bash
pnpm build && pnpm start
```

### Sandbox shows "Vercel Sandbox Ready" but no content
- Wait for the generation to complete (check the terminal logs)
- Try refreshing the sandbox preview or opening the sandbox URL directly
- Check if packages were installed successfully in the logs

### Missing Firecrawl API Key
- For **Prompt Mode**: Not required! Just enter a text description
- For **Clone Mode**: Get your API key from https://firecrawl.dev

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (Next.js)                      │
├─────────────────┬───────────────────────┬───────────────────────┤
│   Home Page     │   Generation Page     │   Preview Iframe      │
│   (Input/Style) │   (Chat + Code)       │   (Sandbox)           │
└────────┬────────┴───────────┬───────────┴───────────┬───────────┘
         │                    │                       │
         v                    v                       v
┌─────────────────────────────────────────────────────────────────┐
│                         API Routes                              │
├─────────────────┬───────────────────────┬───────────────────────┤
│ /scrape-website │ /generate-ai-code     │ /apply-ai-code        │
│ (Firecrawl)     │ (LLM Provider)        │ (Sandbox)             │
└────────┬────────┴───────────┬───────────┴───────────┬───────────┘
         │                    │                       │
         v                    v                       v
┌─────────────────┐ ┌─────────────────────┐ ┌─────────────────────┐
│   Firecrawl     │ │ Gemini/Claude/GPT   │ │  Vercel/E2B         │
│   (Scraping)    │ │ (Code Generation)   │ │  (Sandbox)          │
└─────────────────┘ └─────────────────────┘ └─────────────────────┘
```

## License

MIT