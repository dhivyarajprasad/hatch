# Hatch

AI Kits for home-based micro-businesses. Pick a Kit, answer a few questions about your business, and get a personalized AI assistant — no coding required.

## Setup

1. **Clone / download** this folder.

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add your API key**
   ```bash
   cp .env.example .env
   ```
   Open `.env` and replace `your_api_key_here` with your Anthropic API key.
   Get one at https://console.anthropic.com.

4. **Run the app**
   ```bash
   npm run dev
   ```
   The app opens at **http://localhost:5173**.
   The API proxy server runs at http://localhost:8787 (used internally).

## How it works

- Your business details are saved in your browser's localStorage — nothing is sent to any server except the Anthropic API when you chat.
- The API key lives only in `.env` on your machine and is never exposed to the browser.
- The Express server (`server.js`) is a thin proxy that forwards chat requests to Anthropic and returns the response.

## Kits included

| Kit | What it does |
|-----|-------------|
| 📅 Booking & Intake Assistant | Drafts replies to booking inquiries and collects what you need |
| ✨ Caption & Post Planner | Writes captions and post plans in your brand voice |
| 💬 Customer Reply Helper | Drafts on-brand replies to any customer message |
