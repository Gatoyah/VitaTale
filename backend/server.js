const express = require("express");
const cors = require("cors");
const { generateTags } = require("./ruleEngine");
const { calculateScore } = require("./scoring");
const { generateInsight } = require("./llmInsights");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Simple test endpoint to check if API key loaded
app.get("/test-grok", (req, res) => {
  res.send(
    `Your Groq API key loaded: ${
      process.env.GROQ_API_KEY ? "YES" : "NO"
    }`
  );
});

// Main analyze endpoint
app.post("/analyze", async (req, res) => {
  try {
    const userData = req.body;
    console.log("Received data:", userData);

    // Step 1: Generate tags
    const tags = generateTags(userData);

    // Step 2: Calculate score
    const { score, details } = calculateScore(userData, tags);

    // Step 3: Generate natural language insight via LLM
    const insight = await generateInsight({ score, tags });

    // Step 4: Send JSON response
    res.json({
      insight,
      score,
      tags,
      details,
    });
  } catch (error) {
    console.error("Error processing analyze request:", error);
    res.status(500).json({ error: "Failed to generate insight" });
  }
});

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });

  server.on("error", (err) => {
    if (err && err.code === "EADDRINUSE") {
      console.error(`Port ${port} is already in use.`);
      const nextPort = port + 1;
      console.log(`Attempting to start on port ${nextPort}...`);
      // try next port after short delay to avoid tight recursion
      setTimeout(() => startServer(nextPort), 500);
    } else {
      console.error("Server error:", err);
      process.exit(1);
    }
  });
}

startServer(PORT);
