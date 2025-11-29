function calculateScore(userData, tags) {
  let score = 100;
  const details = [];

  // ---------------------------
  // 1. SLEEP HOURS
  // ---------------------------
  if (tags.includes("sleep-bad")) {
    score -= 10;
    details.push("Sleep level is low (Bad)");
  } else if (tags.includes("sleep-normal")) {
    // no change
    details.push("Sleep is normal");
  } else if (tags.includes("sleep-good")) {
    score += 10;
    details.push("Good sleep level");
  } else if (tags.includes("sleep-extreme")) {
    score -= 25;
    details.push("Extreme sleep duration");
  }

  // ---------------------------
  // 2. STRESS LEVEL
  // ---------------------------
  if (tags.includes("stress-bad")) {
    score -= 10;
    details.push("Stress level is high (Bad)");
  } else if (tags.includes("stress-normal")) {
    details.push("Stress is normal");
  } else if (tags.includes("stress-good")) {
    score += 10;
    details.push("Low stress (Good)");
  } else if (tags.includes("stress-extreme")) {
    score -= 25;
    details.push("Stress extremely high");
  }

  // ---------------------------
  // 3. STEPS / ACTIVITY
  // ---------------------------
  if (tags.includes("steps-bad")) {
    score -= 10;
    details.push("Very low physical activity");
  } else if (tags.includes("steps-normal")) {
    details.push("Normal steps");
  } else if (tags.includes("steps-good")) {
    score += 10;
    details.push("Good physical activity");
  } else if (tags.includes("steps-extreme")) {
    score += 15; // extreme steps = very good
    details.push("Very high physical activity");
  }

  // ---------------------------
  // 4. HYDRATION
  // ---------------------------
  if (tags.includes("hydration-bad")) {
    score -= 10;
    details.push("Low hydration");
  } else if (tags.includes("hydration-normal")) {
    details.push("Hydration is normal");
  } else if (tags.includes("hydration-good")) {
    score += 10;
    details.push("Good hydration");
  } else if (tags.includes("hydration-extreme")) {
    score -= 10; 
    details.push("Excessive hydration (bad)");
  }

  // ---------------------------
  // 5. HEART RATE
  // ---------------------------
  if (tags.includes("heartrate-bad")) {
    score -= 10;
    details.push("Heart rate is abnormal");
  } else if (tags.includes("heartrate-normal")) {
    details.push("Heart rate is normal");
  } else if (tags.includes("heartrate-good")) {
    score += 10;
    details.push("Heart rate in excellent range");
  } else if (tags.includes("heartrate-extreme")) {
    score -= 25;
    details.push("Dangerously abnormal heart rate");
  }

  // ---------------------------
  // 6. MOOD
  // ---------------------------
  if (tags.includes("mood-bad")) {
    score -= 10;
    details.push("Mood is low");
  } else if (tags.includes("mood-normal")) {
    details.push("Mood is neutral");
  } else if (tags.includes("mood-good")) {
    score += 10;
    details.push("Good mood");
  } else if (tags.includes("mood-extreme")) {
    score -= 20;
    details.push("Mood indicates strong stress");
  }

  // ---------------------------
  // FINAL SCORE PROTECTION
  // ---------------------------
  if (score > 100) score = 100;
  if (score < 0) score = 0;

  return { score, details, tags };
}

module.exports = { calculateScore };
