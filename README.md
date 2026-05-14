# Trinethra - Supervisor Feedback Analyzer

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
    - Installation instructions [here](https://docs.ollama.com/quickstart)

## Step 2 - Setting frontend
```bash
npm create vite@latest frontend
npm install
npm run dev
```
- Cleared all the default code with a simple 'hi'.

## Step 3 - Building Backend API

- Used ThunderClient extention of VScode. Can also use Postman for API testing.
- Paste `{"transcript":"How do say hi in japanese"}` in JSON under Body and POST request.
- OUTPUT: "Konnichiwa", it can vary widely.
- Files edited server.js, added: analyzePrompt.js

## Step 4: Build React Frontend using AI
- Asked AI to build a frontend UI that accepts string transcription, analyze button and another interface for displaying response.
- Populated App.js, App.css file in frontend.
- Since the fetch request was being blocked by cors policy, add CORS in server.js.
```bash
> npm i cors
> npm start
```

## Step 5: Customizing Prompt for Ollama

- Edited analyzePrompt.js according to the DeepThought's requirement.
- Asked it response in JSON format.
```JSON
{
  "score": { "value": "number", "label": "string", "band": "string", "justification": "string", "confidence": "low|medium|high" },
  "evidence": [ { "quote": "string", "signal": "positive|negative|neutral", "dimension": "string", "interpretation": "string" } ],
  "kpiMapping": [ { "kpi": "string", "evidence": "string", "systemOrPersonal": "system|personal" } ],
  "gaps": [ { "dimension": "string", "detail": "string" } ],
  "followUpQuestions": [ { "question": "string", "targetGap": "string", "lookingFor": "string" } ]
}
```
- Edited App.jsx to handle the JSON response.
- Response time 30sec-2 min.
- Model llama3.2:1b is not very effective and is inconsistent in it's result.

## Step 6: Testing with Sample Transcripts
- Rubric Scores around 5 to 7

## Final Run
1. Open two terminals
- `cd backend && npm install && npm start`
- `cd frontend && npm install && npm run dev`
2. Application live at localhost:5173
3. Use the UI to paste any transcript (or click sample buttons).


## Architecture
<img width="1355" height="778" alt="Screenshot 2026-05-14 215657" src="https://github.com/user-attachments/assets/1defc24e-4ddd-4e3b-9550-6ced398033c9" />


## Design challenges
1. One Prompt or Many?
    - Two prompts on the first execution, first one telling the model how to analyze and respond. Second one sending the trascription with a reminder to respond in JSON format as instructed in the first.
    - Then from second execution, sending only the prompt with transcription.
2. Structured Output Reliability
    - It's not very good, some time it fails to send proper JSON format and many times skipping some values in the JSON object.
    - Currently I prompted it strictly respond in the defined schema.
    - Future Improvement: The zod validation of the response before sending it to the frontend.
3. Showing Uncertainty
   - The LLM can to wrong, to tackle this problem, all the output is made editable separately in the UI.
   - To avoid losing data to accidental refresh, there is a feature to download this data in JSON format.

