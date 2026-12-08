# CampusSpend development prompts

This record lists the user prompts from the development conversation in order. Block quotes are verbatim excerpts. Summaries describe the rest of each request.

## 1. Environment check

> Check my current working directory and verify that Node.js, npm and Git are available. Do not create or modify any files yet. Note that PowerShell may require npm.cmd instead of npm.

## 2. Product brief and implementation plan

> First, produce a concise implementation plan containing:

The brief called for a responsive student budgeting app for a simulated 60-minute solo hackathon. It requested editable monthly budgets, expense entry and deletion across five categories, monthly spending metrics, interactive charts, personalised recommendations, and browser persistence. The requested stack was React, Vite, Tailwind CSS, Recharts, Lucide, and localStorage, with Vercel compatibility. The brief prioritised a daily allowance, month-end forecasting, and overspending warnings after the mandatory features.

The user asked for architecture, file structure, layout and user journey, calculation rules, milestones, test strategy, deployment strategy, and risk mitigations before any coding. The example used a S$500 budget and expenses of S$50 for Food, S$20 for Transport, and S$30 for Entertainment. It specified expected totals and category shares, immediate updates after deleting Transport, and persistence after refresh.

## 3. Approval and implementation

> I approve your proposed architecture, implementation plan and all three assumptions.

> Proceed with implementing CampusSpend in the current project directory.

The approved assumptions were SGD with a separate budget per month, the browser's local calendar with future expense dates rejected, and storage scoped to the browser profile and site address. The user asked to install dependencies using `npm.cmd`, implement the required features before enhancements, polish the responsive dashboard, execute the planned tests and production build, and report actual results and any remaining limitations. The user also requested a `.gitignore` and deferred GitHub publication and deployment.

## 4. GitHub publication preparation

> Prepare the CampusSpend project for publication to GitHub.

> Do not push to a remote repository or deploy the application yet.

The user asked to initialise Git if needed, review ignore rules, document the project and the prompts used, rerun tests and the build, inspect the staged files for secrets and unnecessary files, and create an initial local commit. The requested report included Git status, the commit ID, verification results, and remaining issues.
