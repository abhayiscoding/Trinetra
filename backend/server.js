import express from 'express';

const app = express();
app.use(express.json());

const OLLAMA_URL = 'http://localhost:11434/api/generate';
const MODEL = 'llama3.2:1b';

async function callOllama(prompt) {
  const response = await fetch(OLLAMA_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      prompt: prompt,
      stream: false,
    })
  });
  const data = await response.json();
  let text = data.response.trim();
  console.log(text);
}
callOllama("What is 2+2");