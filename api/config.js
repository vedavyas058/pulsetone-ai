export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed. Use GET." });
  }

  return res.status(200).json({
    appName: "PulseTone",
    inferenceLocation: "browser",
    modelId: "Xenova/distilbert-base-uncased-finetuned-sst-2-english",
    transformersCdn: "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2",
    maxChars: 2000,
    samples: [
      {
        label: "Positive",
        text: "I absolutely love how fast and private this browser-based AI tool feels!"
      },
      {
        label: "Negative",
        text: "The update broke my workflow and customer support never responded."
      },
      {
        label: "Mixed",
        text: "The design looks clean, though loading took a bit longer than expected."
      }
    ]
  });
}