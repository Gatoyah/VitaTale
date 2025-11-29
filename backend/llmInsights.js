const dotenv = require("dotenv");
const Groq = require("groq-sdk");

dotenv.config(); // Load GROQ_API_KEY from .env

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

/**
 * Generate a natural language insight for the user
 * @param {Object} data - Contains score, tags
 * @returns {Promise<string>} - One concise, human-friendly paragraph
 */
async function generateInsight(data) {
  const { score, tags } = data;

  // Build a concise, single-paragraph prompt
  const userMessage = `
Based on the user’s health score and the metrics provided, create a clear, simple daily routine that will help the user improve their health. 

The routine should include:
- Morning activities
- Afternoon activities
- Evening activities
- How many liters of water to drink and when
- When to walk, jog, or do light exercise
- Simple tasks that feel easy but add up to progress
- A structure they can complete without realizing they’ve accomplished a lot (all in bullets format)

After the routine, add a short encouragement message that is friendly, positive, and uplifting — but do NOT make it the main focus.

Begin with the routine, end with the motivation.
Use the following data to inform your recommendations:
Health Score: ${score}
Tags: ${tags.join(", ")}
`;

  try {
    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b", // your model
      messages: [
        {
          role: "system",
          content:
            "You are a witty, friendly, health-focused AI assistant. Provide insights in a single, concise paragraph.",
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const raw = completion.choices?.[0]?.message?.content || "";
    return raw.replace(/\s+/g, " ").trim(); // single-line paragraph
  } catch (err) {
    console.error("Error generating insight:", err.message || err);

    // Fallback local single-paragraph insight
    return synthesizeLocalInsight(data || {});
  }
}

// Local fallback that outputs one concise paragraph
function synthesizeLocalInsight({ score = 0, tags = [] } = {}) {
  const positives = tags.filter((t) => t.includes("good") || t.includes("normal"));
  const negatives = tags.filter((t) => t.includes("bad") || t.includes("extreme"));

  let paragraph = `Your current health score is ${score}/100. `;
  if (positives.length) paragraph += `You're doing well in areas like ${positives.slice(0, 3).join(", ")}. `;
  if (negatives.length) paragraph += `To improve further, consider paying attention to ${negatives.slice(0, 3).join(", ")}. `;
  paragraph += "Keep up good habits, stay hydrated, rest well, and remember: even small steps can make a big difference!";

  return paragraph.replace(/\s+/g, " ").trim();
}

module.exports = { generateInsight };
