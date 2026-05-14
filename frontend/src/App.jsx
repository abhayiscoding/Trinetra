import React, { useState } from 'react';
import './App.css';

function App() {
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!transcript.trim()) {
      setError('Please paste a supervisor transcript.');
      return;
    }
    setLoading(true);
    setError('');
    setAnalysis(null);
    try {
      const response = await fetch(' http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript })
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Analysis failed');
      }
      const data = await response.json();
      setAnalysis(data);
      console.log(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copySample = (sampleText) => {
    setTranscript(sampleText);
    setError('');
  };
  const sample1 = "Karthik? Haan, he is good. Very sincere boy. Comes on time, leaves on time — actually he stays late most days, I don't ask him to. He's always on the floor. He's not one of those people who sits in the office and sends emails. He's hands-on.\n\nWhat does he do? He helps me with production tracking. Earlier I used to maintain everything in my head — how many pieces came off each machine, what's the rejection rate, what's pending for dispatch. Now Karthik maintains a sheet. Every evening he updates it and sends it to me on WhatsApp. Very useful. I look at it every morning before the shift meeting.\n\nHe also handles a lot of the coordination. When we have quality complaints from Tier 1 — they send an email, sometimes call directly — Karthik takes the first call. He notes down the complaint, talks to the QC team, and gives me a summary. Earlier I used to handle all of this myself. Big relief.\n\nThe new drum brake line — he's been involved from the beginning. He helped set up the machine layout. He did a study on cycle times and suggested we move the deburring station closer to the CNC machines. Good idea. We did it. Saved maybe 10 minutes per batch in material handling.\n\nAny complaints? No, not really. Sometimes he asks too many questions — like he wants to understand everything before doing it. Sometimes in a factory you just need to do it and learn by doing. But this is a minor thing.\n\nOne thing — he doesn't really push back. If I tell him to do something, he does it. Even if it's not the best way. I wish he would tell me sometimes, 'Sir, I think we should do it differently.' But maybe he's still new. He'll get there.\n\nOverall I'm happy. He's become part of the team. The workers on the floor know him. He speaks to them in Marathi — that helps. If you asked them, they would say he's one of us."
  const sample2 = "Meena. Look, she is smart. No doubt. She understands things quickly. But I have some concerns.\n\nShe spends too much time on her laptop. In a garment factory, the action is on the floor — cutting, stitching, finishing, packing. If you're not on the floor, you're not seeing what's happening. I tell her — go to the floor, talk to the line supervisors, see what's stuck. She goes, but after 30 minutes she's back at her desk typing.\n\nShe made some Excel sheets. Fine. One is an order tracker — which order is at which stage, what's the expected completion date. Another one tracks rejection percentages by line. She showed it to me last week in a meeting. The data was correct, I'll give her that. She found that Line 3 has 14% rejection compared to 6% average on the other lines. Nobody had quantified this before.\n\nBut here's my problem. I showed this to my production manager and he said, 'So? We know Line 3 has issues. The operators are new.' So the data is correct but the people on the floor already know. Meena is telling us what we already know, just in Excel format.\n\nShe also wrote something she calls an 'SOP' for the cutting section. Step-by-step process for how to handle a new order — from fabric receiving to pattern matching to cut-plan approval. I looked at it. It's well-written. But nobody uses it. She pinned it on the wall near the cutting master's station. It's still there. Nobody reads it.\n\nI told her — the problem is not that we don't have a process. The problem is that the cutting master gets 5 phone calls during a changeover and loses focus. An SOP on the wall doesn't solve that. She needs to understand the floor reality, not just write documents.\n\nOn the positive side — she did something useful with the dispatch team. She started tracking which orders are at risk of missing the ship date and sending me a daily email by 11 AM. Before this, I would find out about delays at 4 PM when the container was supposed to leave. Now I know by 11 AM and can push. Two weeks ago we saved a shipment to Decathlon because of this. That was good.\n\nMy worry is that she's building things in Excel that nobody asked for and nobody uses. I need someone who solves problems on the floor, not someone who makes beautiful sheets in the office.\n\nIs she failing? No. She's trying. She's just not connecting her work to what actually matters here. If she learns to do that, she could be very good."
  const sample3 = "Anil is my right hand. I don't know how we managed before him.\n\nEvery morning he's in my office at 8:15 with the day's plan — what's in production, what's getting dispatched, what needs my attention. He prioritizes. Before Anil, I used to walk into the factory and get hit with 10 problems at once. Now he filters. He tells me — these 3 need your decision, these 7 I'll handle.\n\nHe handles the retailer complaints. If a retailer calls about expired stock or taste issues, Anil takes the call, logs it, coordinates with the production team to pull the batch records, and gets back to the retailer within 24 hours. Our complaint closure time has gone from 5 days to under 2 days since he started.\n\nHe manages the daily production meeting. I used to run it — 45 minutes, no agenda, everyone talks about everything. Anil took it over, made a structure, now it's 20 minutes. He keeps it focused.\n\nHe also coordinates with our distributor in Pune and the one in Aurangabad. He tracks their stock levels, tells dispatch when to send the next shipment. Earlier my dispatch supervisor would wait until the distributor called and said 'we're out of stock.' Now Anil tracks it proactively.\n\nI'll tell you a story. Three weeks ago, we had a power failure at 2 AM. The cold chain broke. Anil wasn't there — it was the night shift. But the night supervisor called him. Anil came to the factory at 3 AM, personally checked the temperature logs, identified which batches were compromised, held them from dispatch, and had the QC reports ready by the time I arrived at 8 AM. No compromised product reached the market. Last year, a similar incident happened and we had to recall 200 cases of paneer from Reliance Fresh. This time — zero impact.\n\nDoes he have areas to improve? I'm sure he does, but honestly I can't think of any right now. He's so helpful. He takes so much off my plate. I feel like I can finally focus on the business instead of firefighting.\n\nMy production manager — Raghav — he's been here 8 years. He's good at running the machines but he doesn't plan. Anil has started doing Raghav's planning for him. Raghav gives Anil the list of orders and Anil creates the production schedule. I know this is not ideal — Raghav should do his own planning. But it works, so I haven't said anything.\n\nOne more thing — Anil writes very well. His reports to me are clear. When I forward them to my accountant or my distributor, they understand. He has a professional quality that we don't usually see at this level.\n\nIf I could keep him for 2 years instead of 6 months, I would."

return (
  <div className="app">
    <header>
      <h1>Trinethra – Supervisor Feedback Analyzer</h1>
      <p>Paste a transcript → AI extracts evidence, score, gaps, and follow-up questions. <strong>Review and edit before finalizing.</strong></p>
    </header>

    <div className="input-section">
      <textarea
        rows={12}
        placeholder="Paste the supervisor call transcript here..."
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
      />
      <div className="sample-buttons">
        <button onClick={() => copySample(sample1)}>📂 Load Karthik (Veerabhadra)</button>
        <button onClick={() => copySample(sample2)}>📂 Load Meena (Lakshmi Textiles)</button>
        <button onClick={() => copySample(sample3)}>📂 Load Anil (Prabhat Foods)</button>
      </div>
      <button className="analyze-btn" onClick={handleAnalyze} disabled={loading}>
        {loading ? '⏳ Analyzing...' : '🚀 Run Analysis'}
      </button>
      {error && <div className="error">❌ {error}</div>}
    </div>

    {analysis && (
      <div className="results">
        {/* Editable Score Section */}
        <div className="card score-card">
          <h2>Suggested Score</h2>
          <input 
            type="number" 
            min="1" 
            max="10" 
            value={analysis.score?.value || 0}
            onChange={(e) => setAnalysis({...analysis, score: {...analysis.score, value: parseInt(e.target.value)}})}
            style={{width: '60px', fontSize: '24px', fontWeight: 'bold'}}
          />
          <span> – </span>
          <input 
            value={analysis.score?.label || ''}
            onChange={(e) => setAnalysis({...analysis, score: {...analysis.score, label: e.target.value}})}
            style={{fontSize: '18px', fontWeight: 'bold', width: '200px'}}
          />
          <span className={`band ${analysis.score?.band?.toLowerCase().replace(' ', '-')}`}>
            {analysis.score?.band}
          </span>
          <p><strong>Justification:</strong> <textarea value={analysis.score?.justification || ''} onChange={(e) => setAnalysis({...analysis, score: {...analysis.score, justification: e.target.value}})} rows={3} style={{width: '100%'}} /></p>
          <p><strong>Confidence:</strong> {analysis.score?.confidence || 'medium'} <span className="info-icon" title="Review manually if confidence low">ⓘ</span></p>
        </div>

        {/* Editable Evidence */}
        <div className="card">
          <h2>Extracted Evidence <button onClick={() => alert('Click any quote to edit. Add new evidence using the + button below.')}>ℹ️</button></h2>
          {analysis.evidence?.length > 0 ? (
            analysis.evidence.map((e, idx) => (
              <div key={idx} className={`evidence-item signal-${e.signal}`}>
                <textarea value={e.quote} onChange={(ev) => {
                  const newEvidence = [...analysis.evidence];
                  newEvidence[idx].quote = ev.target.value;
                  setAnalysis({...analysis, evidence: newEvidence});
                }} rows={2} style={{width: '100%'}} />
                <select value={e.signal} onChange={(ev) => {
                  const newEvidence = [...analysis.evidence];
                  newEvidence[idx].signal = ev.target.value;
                  setAnalysis({...analysis, evidence: newEvidence});
                }}>
                  <option value="positive">✅ Positive</option>
                  <option value="negative">❌ Negative</option>
                  <option value="neutral">⚪ Neutral</option>
                </select>
                <input value={e.dimension} onChange={(ev) => {
                  const newEvidence = [...analysis.evidence];
                  newEvidence[idx].dimension = ev.target.value;
                  setAnalysis({...analysis, evidence: newEvidence});
                }} placeholder="dimension" />
                <textarea value={e.interpretation} onChange={(ev) => {
                  const newEvidence = [...analysis.evidence];
                  newEvidence[idx].interpretation = ev.target.value;
                  setAnalysis({...analysis, evidence: newEvidence});
                }} rows={2} placeholder="interpretation" style={{width: '100%'}} />
                <button onClick={() => {
                  const newEvidence = analysis.evidence.filter((_, i) => i !== idx);
                  setAnalysis({...analysis, evidence: newEvidence});
                }}>🗑️ Remove</button>
              </div>
            ))
          ) : <p>No evidence yet.</p>}
          <button onClick={() => setAnalysis({...analysis, evidence: [...(analysis.evidence || []), {quote: "", signal: "neutral", dimension: "", interpretation: ""}]})}>➕ Add Evidence</button>
        </div>

        {/* Editable KPI Mapping */}
        <div className="card">
          <h2>KPI Impact</h2>
          {analysis.kpiMapping?.length > 0 ? (
            analysis.kpiMapping.map((k, idx) => (
              <div key={idx}>
                <input value={k.kpi} onChange={(ev) => {
                  const newKpi = [...analysis.kpiMapping];
                  newKpi[idx].kpi = ev.target.value;
                  setAnalysis({...analysis, kpiMapping: newKpi});
                }} placeholder="KPI" />
                <textarea value={k.evidence} onChange={(ev) => {
                  const newKpi = [...analysis.kpiMapping];
                  newKpi[idx].evidence = ev.target.value;
                  setAnalysis({...analysis, kpiMapping: newKpi});
                }} placeholder="evidence" />
                <select value={k.systemOrPersonal} onChange={(ev) => {
                  const newKpi = [...analysis.kpiMapping];
                  newKpi[idx].systemOrPersonal = ev.target.value;
                  setAnalysis({...analysis, kpiMapping: newKpi});
                }}>
                  <option value="system">🏗️ System</option>
                  <option value="personal">👤 Personal</option>
                </select>
                <button onClick={() => {
                  const newKpi = analysis.kpiMapping.filter((_, i) => i !== idx);
                  setAnalysis({...analysis, kpiMapping: newKpi});
                }}>🗑️</button>
              </div>
            ))
          ) : <p>No KPI mapping yet.</p>}
          <button onClick={() => setAnalysis({...analysis, kpiMapping: [...(analysis.kpiMapping || []), {kpi: "", evidence: "", systemOrPersonal: "personal"}]})}>➕ Add KPI</button>
        </div>

        {/* Editable Gaps */}
        <div className="card">
          <h2>Gap Analysis</h2>
          {analysis.gaps?.length > 0 ? (
            analysis.gaps.map((g, idx) => (
              <div key={idx}>
                <input value={g.dimension} onChange={(ev) => {
                  const newGaps = [...analysis.gaps];
                  newGaps[idx].dimension = ev.target.value;
                  setAnalysis({...analysis, gaps: newGaps});
                }} placeholder="dimension" />
                <textarea value={g.detail} onChange={(ev) => {
                  const newGaps = [...analysis.gaps];
                  newGaps[idx].detail = ev.target.value;
                  setAnalysis({...analysis, gaps: newGaps});
                }} placeholder="detail" />
                <button onClick={() => {
                  const newGaps = analysis.gaps.filter((_, i) => i !== idx);
                  setAnalysis({...analysis, gaps: newGaps});
                }}>🗑️</button>
              </div>
            ))
          ) : <p>No gaps identified.</p>}
          <button onClick={() => setAnalysis({...analysis, gaps: [...(analysis.gaps || []), {dimension: "", detail: ""}]})}>➕ Add Gap</button>
        </div>

        {/* Editable Follow-up Questions */}
        <div className="card">
          <h2>Follow-up Questions</h2>
          {analysis.followUpQuestions?.length > 0 ? (
            analysis.followUpQuestions.map((q, idx) => (
              <div key={idx}>
                <textarea value={q.question} onChange={(ev) => {
                  const newQ = [...analysis.followUpQuestions];
                  newQ[idx].question = ev.target.value;
                  setAnalysis({...analysis, followUpQuestions: newQ});
                }} placeholder="question" rows={2} style={{width: '100%'}} />
                <input value={q.targetGap} onChange={(ev) => {
                  const newQ = [...analysis.followUpQuestions];
                  newQ[idx].targetGap = ev.target.value;
                  setAnalysis({...analysis, followUpQuestions: newQ});
                }} placeholder="target gap" style={{width: '45%'}} />
                <input value={q.lookingFor} onChange={(ev) => {
                  const newQ = [...analysis.followUpQuestions];
                  newQ[idx].lookingFor = ev.target.value;
                  setAnalysis({...analysis, followUpQuestions: newQ});
                }} placeholder="looking for" style={{width: '45%'}} />
                <button onClick={() => {
                  const newQ = analysis.followUpQuestions.filter((_, i) => i !== idx);
                  setAnalysis({...analysis, followUpQuestions: newQ});
                }}>🗑️</button>
              </div>
            ))
          ) : <p>No follow-up questions yet.</p>}
          <button onClick={() => setAnalysis({...analysis, followUpQuestions: [...(analysis.followUpQuestions || []), {question: "", targetGap: "", lookingFor: ""}]})}>➕ Add Question</button>
        </div>

        {/* Export Button */}
        <div className="card">
          <button onClick={() => {
            const dataStr = JSON.stringify(analysis, null, 2);
            const blob = new Blob([dataStr], {type: 'application/json'});
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `analysis-${new Date().toISOString()}.json`;
            a.click();
            URL.revokeObjectURL(url);
          }}>💾 Export Analysis (JSON)</button>
          <button onClick={() => setAnalysis(null)} style={{marginLeft: '10px', background: '#e53e3e'}}>🗑️ Clear Analysis</button>
        </div>
      </div>
    )}
  </div>
  );
}
export default App;