// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // Select the form and result elements
  const form = document.querySelector(".healthForm");
  const resultCard = document.getElementById("resultCard");
  const resultText = document.getElementById("resultText");

  // Listen for form submit
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent default page reload

    // Collect user input
    const inputData = {
      sleepHours: parseFloat(document.getElementById("sleepHours").value),
      stressLevel: parseFloat(document.getElementById("stressLevel").value),
      steps: parseInt(document.getElementById("steps").value),
      hydration: parseFloat(document.getElementById("hydration").value),
      heartRate: parseInt(document.getElementById("heartRate").value),
      mood: document.getElementById("mood").value,
    };

    try {
      // Show a "processing" message
      resultCard.style.display = "block";
      resultText.innerText = "Generating your personalized insight... 🧠✨";

      // Send data to backend
      const response = await fetch("http://localhost:3000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputData),
      });

      // Parse the JSON response
      const result = await response.json();

      // Display the LLM-generated insight
      resultText.innerText = result.insight || "No insight returned.";
    } catch (error) {
      console.error("Error fetching insight:", error);
      resultText.innerText =
        "Failed to get insight. Make sure the backend is running.";
    }
  });
});
