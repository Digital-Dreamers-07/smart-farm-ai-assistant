const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
// gemini-flash-lite-latest always points at Google's current stable Flash-Lite
// model, so the app keeps working when an older model version is retired.
// Flash-Lite answers in 1-2 s; the bigger Flash models took 20-40 s in testing.
const GEMINI_MODEL = import.meta.env.VITE_GEMINI_MODEL || "gemini-flash-lite-latest";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

// Sends parts (text and/or inlineData) to Gemini and returns the reply text.
// Throws an Error whose message is safe to show to the user.
export const callGemini = async (parts) => {
  if (!GEMINI_API_KEY) {
    throw new Error("AI features are not configured: VITE_GEMINI_API_KEY is missing from this build.");
  }

  let response;
  try {
    response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY,
      },
      body: JSON.stringify({ contents: [{ parts }] }),
    });
  } catch {
    throw new Error("Could not reach the AI service. Check your internet connection.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error("Gemini API error:", response.status, data?.error);
    throw new Error(data?.error?.message || `AI request failed (${response.status}).`);
  }

  const text = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("")
    .trim();
  if (!text) {
    throw new Error("The AI returned an empty answer. Please try again.");
  }
  return text;
};

export const fetchRecommendations = async (soil, location, season) => {
  const prompt = `
You are a smart farming assistant for farmers in India. Recommend crops for:
- Soil type: ${soil}
- Location: ${location}
- Season: ${season}

Write the answer in Markdown with these sections, tailored to the soil, location and season given above:

## Climate and soil overview
Two or three sentences on the local climate in that season and what this soil type means for farming.

## Recommended crops
A bulleted list of 5-8 crops. For each: **crop name**, why it suits these conditions, and one practical growing tip.

## Soil management tips
Short bullets on drainage, pH, tilling, mulching and fertiliser for this soil type.

## Crops to avoid
2-4 crops that do poorly here, with a short reason each.

End with one line advising a soil test and contact with the local agricultural department in ${location}.
Keep it practical and easy to read.
`;

  return callGemini([{ text: prompt }]);
};



export const fetchGeminiCropPrices = async (category) => {
  const prompt = `
  You are a farming price estimation assistant. Provide a list of the top 20 crops under the category: "${category}" with their estimated market prices in India. 

  Ensure the output follows this format:
  Crop: [Crop Name]
  Price: ₹[Price range per quintal or kg]
  Region: [Region where it is commonly grown]
  ---
  Repeat this format for each crop.
  `;

  const cropPrices = await callGemini([{ text: prompt }]);

  // Clean the output
  return cropPrices
    .replace(/\*/g, "") // Remove Markdown bold/italics
    .replace(/---/g, "") // Remove separators
    .trim();
};


//crops details future to grow 

export const fetchGeminiCropDetails = async (cropName) => {
  const prompt = `
  You are an expert farming assistant. Provide short, precise details about the crop "${cropName}" in 5 points:

  Output Format:
  - 🌾 Name: [Crop name]
  - 💰 Price: ₹[Price range per kg/quintal in India]
  - 📍 Region: [Key regions grown in India]
  - 🌿 Season: [Best season to grow]
  - 💡 Tips: [1-2 short farming tips]

  Keep it concise, clear, and to the point.
  `;

  return callGemini([{ text: prompt }]);
};
