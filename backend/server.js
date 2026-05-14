import express from 'express';
import cors from 'cors';
import { buildSystemPrompt, buildUserPrompt } from './analyzePrompt.js';

const app = express();
app.use(cors());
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
//   console.log(data);
  let text = data.response.trim();
  console.log(text);

  // Extract JSON from possible surrounding text
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) text = jsonMatch[0];  
  try {
    return JSON.parse(text);
  } catch (e) {
    // console.log('JSON parse failed,',e);
    // Fallback: returning a minimal valid structure
    return {
      score: { value: 0, label: "Unable to parse", band: "", justification: "LLM output malformed. Please review transcript manually.", confidence: "low" },
      evidence: [],
      kpiMapping: [],
      gaps: [{ dimension: "execution", detail: "Automatic analysis failed. Manual review needed." }],
      followUpQuestions: [{ question: "Please re-run analysis or contact support.", targetGap: "parsing_error", lookingFor: "Valid JSON response" }]
    };
  };
};

app.post('/api/analyze', async (req, res) => {
  const { transcript } = req.body;
  console.log(transcript);
  if (!transcript || transcript.trim().length < 10) {
    return res.status(400).json({ error: 'Transcript must be at least 50 characters.' });
  }
    
  const systemPrompt = buildSystemPrompt();
  const userPrompt = buildUserPrompt(transcript);
  const fullPrompt = `${systemPrompt}\n\n${userPrompt}`;
  
  try {
    const result = await callOllama(fullPrompt);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Analysis failed. Ensure Ollama is running and model is pulled.' });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
