export function saveApiKey(key) {
  localStorage.setItem("anthropic_api_key", key);
}

export function hasApiKey() {
  return !!localStorage.getItem("anthropic_api_key");
}

export function clearApiKey() {
  localStorage.removeItem("anthropic_api_key");
}

export async function askAI(notes, mode) {
  const apiKey = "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";

  if (!apiKey) {
    throw new Error("No API key found.");
  }

  let prompt = "";

  if (mode === "flashcards") {
    prompt = `Create 5 flashcards from these notes. Format each as:

Q: [question]
A: [answer]

Keep answers short and clear.

Notes:
${notes}`;
  } else if (mode === "summary") {
    prompt = `Summarize these notes in simple bullet points. 
Keep it concise and easy to revise from.

Notes:
${notes}`;
  } else if (mode === "quiz") {
    prompt = `Create a 5 question multiple choice quiz from these notes. Format as:

1. [Question]
   a) [option]
   b) [option]
   c) [option]
   d) [option]
   Answer: [correct letter]

Notes:
${notes}`;
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.log("API Error:", data);
    throw new Error(data.error?.message || "API request failed");
  }

  return data.content[0].text;
}