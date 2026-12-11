
const fs = require("node:fs");
const { execSync } = require("node:child_process");
const path = require("node:path");

const logFile = path.join(__dirname, "activity.log");

function log(message) {
  console.log(`[${new Date().toLocaleTimeString()}] ${message}`);
}

function run(command) {
  log(`Executing: ${command}`);

  execSync(command, {
    cwd: __dirname,
    stdio: "inherit",
  });
}

async function main() {
  try {
    // Step 1: Generate activity
    log("STEP 1: Generating activity...");

    const now = new Date();
    const activity = now.toISOString();

    // Step 2: Write to file
    log("STEP 2: Writing activity to file...");

    fs.appendFileSync(
      logFile,
      `${activity}\n`,
      "utf8"
    );

    log("Activity successfully written.");

    // Step 3: Git add
    log("STEP 3: Adding files to Git...");

    run("git add activity.log");

    // Step 4: Git commit
    log("STEP 4: Creating commit...");

    const commitMessage = `chore: update activity log ${activity}`;

    run(`git commit -m "${commitMessage}"`);

    // Step 5: Git push
    log("STEP 5: Pushing to GitHub...");

    run("git push origin HEAD");

    log("SUCCESS: All operations completed!");

  } catch (error) {
    log("ERROR: Operation failed!");
    console.error(error.message);
    process.exitCode = 1;
  }
}

main();
