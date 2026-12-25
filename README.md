# Loan & EMI Calculator

A responsive loan EMI calculator built using **HTML, CSS and vanilla JavaScript**. No frameworks or build tools are required.

## Features
- Loan amount, annual interest rate and tenure inputs
- Matching range sliders
- Monthly EMI, total interest and total repayment calculation
- Principal-versus-interest visual breakdown
- Input validation and reset button
- Responsive layout for desktop and mobile
- Indian Rupee formatting

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in a modern web browser.
3. Enter loan details and select **Calculate EMI**.

No installation is needed. Google Fonts are loaded online; the system will use fallback fonts if you are offline.

## Deploy
### GitHub
Create a repository and upload `index.html`, `style.css`, `script.js` and `README.md`.

### Netlify
Use **Add new site → Deploy manually** and drag the extracted project folder into the deployment area.

### Vercel
Import the GitHub repository. This is a static site; no build command is required and the output directory can be left as the project root.

## EMI formula
For a monthly interest rate `r`, principal `P`, and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

When the interest rate is zero, EMI is `P / n`.

## Important
This is an educational project and provides estimates only. Actual loan terms and lender rounding may produce different values.
