# Trinetra - Supervisor Feedback Analyzer

AI-assisted tool that analyzes superior transcripts and outputs an editable structured analysis using local ollama model.

## Step 1 - Setting the backend
```bash
> mkdir backend; cd backend
> npm init -y
- Change "type": "module"
> touch server.js
> npm i express
> npm start
```
OUTPUT: 2 + 2 = 4

- Used llama3.2:1b
    - Reason is it's being small in size.
    - Althrough it doesn't respond in JSON format properly.
    - Installation instructions (here)[https://docs.ollama.com/quickstart]

## Step 2 - Setting frontend
```bash
npm create vite@latest my-react-app
npm install
npm run dev
```
- Cleared all the default code with a simple 'hi'.

## Step 3 - Building Backend API

- Used ThunderClient extention of VScode. Can also use Postman for API testing.
- Paste `{"transcript":"How do say hi in japanese"}` in JSON under Body and POST request.
- OUTPUT: "Konnichiwa", it can vary widely.
- Files edited server.js, added: analyzePrompt.js
