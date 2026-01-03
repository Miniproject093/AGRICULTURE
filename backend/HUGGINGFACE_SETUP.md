# Hugging Face Free API Setup Guide

## ✅ Why Hugging Face?
- **Completely FREE** - No quota limits
- **No billing needed** - Ever
- **Powerful models** - Uses Mistral-7B (high quality)
- **Simple setup** - Just need an API token

## 📝 Steps to Get Your Free API Key

### 1. Sign Up (Free)
Go to: https://huggingface.co/
Click "Sign Up" and create an account (takes 2 minutes)

### 2. Get Your API Token
1. After signing in, go to: https://huggingface.co/settings/tokens
2. Click **"New token"**
3. Give it a name (e.g., "Agriculture App")
4. Select **"Read"** permission (that's all you need)
5. Click **"Create token"**
6. Copy the token (starts with `hf_`)

### 3. Add to .env File
Edit `backend/.env` (do NOT commit real keys):
```
# Replace the value below with your Hugging Face token when running locally
HF_API_KEY=REPLACE_WITH_YOUR_HF_API_KEY
PORT=3001
```

### 4. Test It
1. Restart the backend server
2. Your app will now work completely FREE with unlimited API calls!

## 🚀 Run the System

Terminal 1 - Backend:
```bash
cd backend
node server.js
```

Terminal 2 - Frontend:
```bash
npm run dev
```

Then open http://localhost:5173 (or the URL shown) in your browser.

## 💡 What's Different?
- Same soil advice system
- Same location selection
- Same simple farmer-friendly UI
- BUT: Now uses open-source Mistral-7B model from Hugging Face
- No API quotas - you can use it forever for free!

## ⚠️ Model Quality Notes
- Mistral-7B is very good but may need slightly different prompts than Gemini
- If responses seem odd, the backend will auto-handle gracefully
- You can swap to other free models anytime at: https://huggingface.co/models

## Questions?
- Hugging Face docs: https://huggingface.co/docs/api-inference/
- Free models list: https://huggingface.co/models?inference=true&sort=downloads
