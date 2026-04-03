# Smart Note Maker

AI-powered YouTube video summarizer, note taker, and question generator.

## How to run locally

Follow these steps to get the project running on your computer:

### 1. Prerequisites
- Make sure you have **Node.js** installed (version 18 or higher).
- You will need a **Gemini API Key**. You can get one for free at [aistudio.google.com](https://aistudio.google.com/app/apikey).

### 2. Installation
1. Extract the ZIP file to a folder.
2. Open your terminal (Command Prompt, PowerShell, or Terminal).
3. Navigate to the project folder:
   ```bash
   cd path/to/your/project
   ```
4. Install the dependencies:
   ```bash
   npm install
   ```

### 3. Configuration
1. Create a file named `.env` in the root directory (the same folder where `package.json` is).
2. Add your Gemini API key to the `.env` file:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

### 4. Start the Application
1. Run the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and go to `http://localhost:3000`.

## Troubleshooting (If it's not working)

If you see an error or a blank screen, check these common issues:

1.  **Node.js Version**: Run `node -v` in your terminal. It must be **18.0.0 or higher**.
2.  **Missing .env file**: Make sure the file is named exactly `.env` (not `.env.txt` or `.env.example`).
3.  **API Key**: Ensure your API key is correct and has no spaces or quotes around it in the `.env` file.
4.  **Dependencies**: If you see "module not found" errors, try deleting the `node_modules` folder and running `npm install` again.
5.  **Browser Console**: Press `F12` in your browser and look at the **Console** tab. If there's a red error message, it will tell you exactly what's wrong.
6.  **Port 3000**: If another app is using port 3000, the server might not start. You can change the port in `package.json` if needed.
- **Smart Summaries**: Get the gist of long videos.
- **Structured Notes**: Organized bullet points for better retention.
- **Quiz Yourself**: AI-generated questions to test your understanding.
- **Multi-language Support**: Summarize in English, Hindi, or Odia.
- **Export as PDF**: Save your notes for offline study.

---
Developed by **RITE** Student.
