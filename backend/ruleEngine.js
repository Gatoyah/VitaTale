function generateTags(userData) {
  const tags = [];

  // ---------------------------
  // 1. SLEEP HOURS
  // ---------------------------
  if (userData.sleepHours <= 3) {
    tags.push("sleep-bad");
  } else if (userData.sleepHours >= 4 && userData.sleepHours <= 5) {
    tags.push("sleep-normal");
  } else if (userData.sleepHours >= 6 && userData.sleepHours <= 8) {
    tags.push("sleep-good");
  } else if (userData.sleepHours >= 9) {
    tags.push("sleep-extreme");
  }

  // ---------------------------
  // 2. STRESS LEVEL
  // ---------------------------
  if (userData.stressLevel >= 7 && userData.stressLevel <= 8) {
    tags.push("stress-bad");
  } else if (userData.stressLevel >= 4 && userData.stressLevel <= 6) {
    tags.push("stress-normal");
  } else if (userData.stressLevel >= 1 && userData.stressLevel <= 3) {
    tags.push("stress-good");
  } else if (userData.stressLevel >= 9) {
    tags.push("stress-extreme");
  }

  // ---------------------------
  // 3. STEPS WALKED
  // ---------------------------
  if (userData.steps <= 2000) {
    tags.push("steps-bad");
  } else if (userData.steps >= 2001 && userData.steps <= 5000) {
    tags.push("steps-normal");
  } else if (userData.steps >= 5001 && userData.steps <= 10000) {
    tags.push("steps-good");
  } else if (userData.steps > 10000) {
    tags.push("steps-extreme");
  }

  // ---------------------------
  // 4. HYDRATION (LITERS)
  // ---------------------------
  if (userData.hydration < 1.0) {
    tags.push("hydration-bad");
  } else if (userData.hydration >= 1.0 && userData.hydration <= 1.4) {
    tags.push("hydration-normal");
  } else if (userData.hydration >= 1.5 && userData.hydration <= 3.0) {
    tags.push("hydration-good");
  } else if (userData.hydration > 3.0) {
    tags.push("hydration-extreme");
  }

  // ---------------------------
  // 5. HEART RATE (BPM)
  // ---------------------------
  if (userData.heartRate > 120 || userData.heartRate < 40) {
    tags.push("heartrate-extreme");
  } else if (userData.heartRate >= 91 && userData.heartRate <= 120) {
    tags.push("heartrate-bad");
  } else if (
    (userData.heartRate >= 40 && userData.heartRate <= 50) ||
    (userData.heartRate >= 71 && userData.heartRate <= 90)
  ) {
    tags.push("heartrate-normal");
  } else if (userData.heartRate >= 51 && userData.heartRate <= 70) {
    tags.push("heartrate-good");
  }

  // ---------------------------
  // 6. MOOD
  // ---------------------------
  if (userData.mood === "happy") {
    tags.push("mood-good");
  } else if (userData.mood === "neutral") {
    tags.push("mood-normal");
  } else if (userData.mood === "tired") {
    tags.push("mood-bad");
  } else if (userData.mood === "stressed") {
    tags.push("mood-extreme");
  }

  return tags;
}

module.exports = { generateTags };
