# CampusSpend

CampusSpend helps university students see where their monthly allowance goes and how much they can spend before the month ends. It was built as a prototype for a simulated 60-minute solo AI coding hackathon.

## Features

- Set and edit a separate monthly budget in Singapore dollars (SGD).
- Add and delete dated expenses in Food, Transport, Entertainment, Shopping, and Other.
- Review past months and see total spending, budget remaining, and budget utilisation.
- Explore spending by category with an interactive donut chart and a labelled breakdown.
- Get spending recommendations based on your largest category and budget usage.
- See a daily allowance, a month-end forecast, and projected or actual overspending warnings.
- Keep budgets and expenses across refreshes using browser storage.

## Technology

React manages the interface and dashboard state. Vite runs the development server and builds the static site. Tailwind CSS handles styling, Recharts draws the category chart, and Lucide provides icons. Browser `localStorage` holds budgets and expenses. The app needs only a browser and static hosting.

`src/components/` holds the dashboard features. `src/lib/budget.js` contains the calculations, and `src/lib/storage.js` validates and saves the data. The toolchain uses the WebAssembly distribution of Rollup because Windows Application Control blocked the native module during development.

## Run locally

Use Node.js 24 and npm. Development was verified with Node.js 24.20.0 and npm 11.19.0.

From the project directory in Windows PowerShell, run:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [http://localhost:5173/](http://localhost:5173/). On macOS and Linux, use `npm` in place of `npm.cmd`.

## How the numbers work

Amounts are stored in cents so totals stay exact. Expenses are grouped by their calendar date in the browser's local calendar. The form accepts dates through today.

| Metric | Calculation |
| --- | --- |
| Total spending | Sum of all expenses dated in the selected month. |
| Remaining budget | Monthly budget minus total spending. A negative balance shows the overage. |
| Budget utilisation | Total spending divided by budget, multiplied by 100. It can exceed 100%. |
| Category share | Category subtotal divided by total spending, multiplied by 100. The chart shows an empty state when there are no expenses. |
| Daily allowance | Remaining budget divided by calendar days left, including today. Rounded down to a cent, with a minimum of S$0. |
| Month-end forecast | Spending to date divided by elapsed calendar days, including today, then multiplied by the total number of days in the month. |

The daily allowance and forecast apply to the current month. The allowance needs a budget, and the forecast needs at least one expense. Recommendations show the largest category and its share of spending, suggest reviewing upcoming purchases at 80% utilisation, and flag a full budget, an actual overage, or a projected overage when applicable.

## Tests and production build

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

- **Publication check.** All six automated tests passed. They cover the example budget, expense removal, exact cents, empty states, calendar boundaries, forecasts, and storage failures. The production build completed and emitted the JavaScript bundle-size warning described below.
- **Implementation browser check.** Chrome showed S$100 spent, S$400 remaining, 20% utilisation, and category shares of 50% Food, 20% Transport, and 30% Entertainment on a S$500 budget. Deleting the S$20 Transport expense updated the figures to S$80 spent, S$420 remaining, and 16% utilisation. A refresh preserved the budget and the deletion. The check also exercised desktop chart hover, tap in an emulated 360px viewport, required-field focus, and keyboard access to the forecast explanation.

The production build writes to `dist/`. A future Vercel deployment can use `npm run build` and serve that directory without environment variables.

## Limitations

- Saved data is tied to the browser profile and site address. Clearing site data deletes budgets and expenses.
- The forecast extrapolates the current average spending pace. Early-month activity and one-off purchases can shift it sharply.
- Browser interaction checks used Chrome and mobile emulation. Physical-device and other browser checks remain unverified.
- Vite reports that the minified JavaScript bundle exceeds its 500 kB warning threshold.

See [PROMPTS.md](PROMPTS.md) for the development prompt record.
