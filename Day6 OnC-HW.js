// Day 6 - Operators & Conditionals Practice Homework

let totalTests = 12;          // Total number of test cases
let passedTests = 10;         // Passed count
let failedTests = totalTests - passedTests;
let passRate = ((passedTests / totalTests) * 100).toFixed(1); // Rounded to 1 decimal place

let environment = "staging";  // Can be "staging" or "production"
let isStable = true;          // true or false

console.log("📊 Test Summary:");
console.log(`Total: ${totalTests} | Passed: ${passedTests} | Failed: ${failedTests}`);
console.log(`Pass Rate: ${passRate}%`);

// Conditional Logic
if (passRate >= 85 && isStable && environment === "production") {
  console.log("✅ Build Approved for Production Deployment");
} else if (passRate >= 75 && environment === "staging") {
  console.log("⚠️ Build Acceptable for Staging - Needs Further Testing");
} else if (passRate >= 55 || isStable) {
  console.log("🟡 Partial Pass - Proceed with Caution");
} else {
  console.log("❌ Build Failed QA Validation");
}
