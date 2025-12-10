
# Resumify AI - Professional Resume Builder

Resumify AI is a modern, AI-powered web application that transforms plain text or job descriptions into professionally formatted, print-ready PDF resumes and cover letters. **Now supporting Google Gemini, OpenAI (GPT-4), and Anthropic Claude.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Gemini](https://img.shields.io/badge/AI-Gemini-orange)
![OpenAI](https://img.shields.io/badge/AI-OpenAI-green)
![Claude](https://img.shields.io/badge/AI-Claude-purple)

## 🌟 Features

*   **Multi-LLM Support:** Choose your preferred AI provider: **Google Gemini**, **OpenAI**, or **Anthropic Claude**.
*   **AI Resume Parsing:** Instantly extracts structured data (experience, skills, education) from raw text.
*   **ATS Optimization:** Tailors resumes to specific job descriptions by rewriting summaries and reordering skills.
*   **Cover Letter Generator:** Creates matching cover letters based on the resume and target job.
*   **Real-time Preview:** Split-screen view with "Editor" and "Preview" panes.
*   **Multiple Templates:** Choose from Modern, Minimal, Classic, Sidebar, and Executive themes.
*   **Customization:** Adjustable fonts, accent colors, and dark/light mode.
*   **PDF Export:** Print-perfect CSS ensuring high-quality PDF output.
*   **Mobile Responsive:** Tab-based navigation for mobile editing and reviewing.
*   **Monetization Ready:** Built-in Google AdSense integration.

## 🛠️ Tech Stack

*   **Frontend:** React 19, TypeScript
*   **Styling:** Tailwind CSS (with `typography` and print modifiers)
*   **AI Integration:**
    *   Google GenAI SDK (`@google/genai`)
    *   OpenAI API (Chat Completions)
    *   Anthropic API (Messages)
*   **Icons:** Lucide React
*   **Build Tool:** Vite

---

## 🚀 Getting Started

### Prerequisites

*   Node.js (v18 or higher)
*   npm or yarn
*   API Keys for your preferred AI providers.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/resumify-ai.git
    cd resumify-ai
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Setup (Required):**
    Configuration is handled exclusively via environment variables. Create a `.env` file in the root directory.

    **Option A: Using Google Gemini (Default)**
    ```env
    AI_PROVIDER=gemini
    API_KEY=your_google_gemini_api_key_here
    # Optional: AI_MODEL=gemini-2.5-flash
    ```

    **Option B: Using OpenAI**
    ```env
    AI_PROVIDER=openai
    OPENAI_API_KEY=your_openai_api_key_here
    # Optional: AI_MODEL=gpt-4o
    ```

    **Option C: Using Anthropic Claude**
    ```env
    AI_PROVIDER=claude
    CLAUDE_API_KEY=your_claude_api_key_here
    # Optional: AI_MODEL=claude-3-5-sonnet-20240620
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

---

## 💰 Monetization (Google Ads) Setup

To enable Google Ads on your deployed application:

1.  **Get AdSense Account:** Sign up at [Google AdSense](https://adsense.google.com).
2.  **Get Publisher ID:** Find your `ca-pub-XXXXXXXXXXXXXXXX` ID in the AdSense dashboard (Account > Settings > Account Information).
3.  **Update HTML:**
    *   Open `index.html`.
    *   Find the AdSense script tag and replace `client=ca-pub-XXXXXXXXXXXXXXXX` with your actual ID.
4.  **Create Ad Units:**
    *   In AdSense, go to **Ads > By ad unit**.
    *   Create a "Display ad".
    *   Copy the `data-ad-slot` number (e.g., `1234567890`).
5.  **Update Code:**
    *   Open `App.tsx`.
    *   Find the `<AdUnit />` component.
    *   Update the `slotId` prop with your specific slot ID.
    *   (Optional) You can create different slot IDs for different positions in the app.

---

## 🎨 Customization

### Adding New Fonts
1.  Import the font in `index.html` (Google Fonts).
2.  Update `tailwind.config` in `index.html` (or `tailwind.config.js`) to include the font family.
3.  Update `types.ts` to include the font name in the `FontFamily` type.
4.  Update `components/ResumeTemplates.tsx` (`getFontClass`) to map the type to the CSS class.
5.  Update the selector in `App.tsx`.

### Modifying Templates
Templates are located in `components/ResumeTemplates.tsx`.
*   **Structure:** Each theme is a conditional block (e.g., `if (theme === 'modern')`).
*   **Styling:** Uses standard Tailwind classes.
*   **Print Styles:** Use the `print:` modifier (e.g., `print:text-black`) to ensure elements look correct on paper.

### Changing AI Prompts
Logic resides in `services/geminiService.ts` (this service handles all providers: Gemini, OpenAI, and Claude).
*   **Parsing:** Modify `parseResumeText` prompt to change how data is extracted.
*   **Optimization:** Modify `optimizeResume` to change how the ATS tuning behaves.

---

## 📱 Mobile Deployment (Android & iOS)

To deploy this web application as a native mobile app, we use **Capacitor**. This wraps your React build in a native web view container.

### 1. Initial Setup

Install Capacitor in your project:

```bash
npm install @capacitor/core
npm install -D @capacitor/cli
```

Initialize Capacitor (Answer the prompts: Name="Resumify", ID="com.resumify.app"):

```bash
npx cap init
```

### 2. Build the Web App

You must build the React project before syncing with mobile platforms.

```bash
# Assumes standard Vite build output is 'dist'
npm run build
```

*Check your `capacitor.config.json` and ensure `webDir` matches your build output folder (usually `dist` or `build`).*

### 3. Android Deployment

1.  **Install Android dependency:**
    ```bash
    npm install @capacitor/android
    npx cap add android
    ```

2.  **Sync the build:**
    ```bash
    npx cap sync
    ```

3.  **Open in Android Studio:**
    ```bash
    npx cap open android
    ```
    *   Wait for Gradle to sync.
    *   Connect an Android device or use an emulator.
    *   Click the "Run" (Play) button.

### 4. iOS Deployment (Mac Only)

1.  **Install iOS dependency:**
    ```bash
    npm install @capacitor/ios
    npx cap add ios
    ```

2.  **Sync the build:**
    ```bash
    npx cap sync
    ```

3.  **Open in Xcode:**
    ```bash
    npx cap open ios
    ```
    *   You must sign the app with your Apple Developer Team in the "Signing & Capabilities" tab.
    *   Select a Simulator or connected iPhone.
    *   Click the "Play" button.

### Mobile-Specific Considerations
*   **API Key:** Since the API Keys are baked into the frontend build via `process.env`, ensure your `.env` file is correct before running `npm run build`. The built app will contain these keys.
*   **SafeArea:** The app layout is responsive, but you may need to add `viewport-fit=cover` to the meta tag in `index.html` for notched phones.

---

## 🚢 Web Deployment

### Vercel / Netlify
1.  Push code to GitHub.
2.  Import repository to Vercel/Netlify.
3.  **Critical:** Add your `API_KEY`, `OPENAI_API_KEY`, or `CLAUDE_API_KEY` (and `AI_PROVIDER`) in the Deployment Settings / Environment Variables section.
4.  Deploy.

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.