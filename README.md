# Tiara Collections - Luxury Ethnic Wear

A premium React-based e-commerce application for ethnic fashion, featuring a luxury design, admin dashboard, and integrated Supabase authentication.

## 🚀 Local Setup (VS Code)

To run this project on your own computer using VS Code, follow these steps:

### 1. Prerequisites
- Install **Node.js** (v18 or higher) from [nodejs.org](https://nodejs.org/).
- Install **VS Code**.

### 2. Download and Open
- Download the ZIP file from AI Studio (Settings > Export to ZIP) and extract it.
- Open the extracted folder in VS Code.

### 3. Install Dependencies
Open the terminal in VS Code (`Ctrl + ` ` or Terminal > New Terminal) and run:
```bash
npm install
```

### 4. Configure Environment Variables
- Create a new file named `.env` in the root folder.
- Copy the contents from `.env.example` into `.env`.
- Fill in your **Supabase URL** and **Anon Key** from your Supabase project dashboard.
- Add your **Gemini API Key** if you plan to use AI features.

### 5. Run the Project
Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

## 📦 Project Structure
- `src/`: React source code (components, pages, contexts).
- `public/`: Static assets (images, icons).
- `server.ts`: Express server that integrates Vite (Standard for full-stack deployment).
- `vite.config.ts`: Configuration for Vite, Tailwind CSS, and path aliases.

## 🛠 Tech Stack
- **Frontend**: React 19, Tailwind CSS 4, Lucide React, Framer Motion.
- **Backend/Auth**: Supabase.
- **AI**: Google Gemini API.
- **Tooling**: Vite, TypeScript, Express.

## 🌐 Hosting Instructions
- **Stay on Vercel/Netlify**: You can push this code to GitHub and connect it to Vercel or Netlify. 
- **Important**: Since this project uses an Express backend (`server.ts`), ensure your hosting provider supports Node.js servers. For static-only hosting, you may need to update the `dev` script in `package.json` to just `vite`.
