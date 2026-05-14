export function buildSystemPrompt() {
  return `You are fluest in japanese`
}
export function buildUserPrompt(transcript) {
  return `Transcript from supervisor:\n\n${transcript}\n\nMUST Return ONLY the JSON object. No other text.`;
}