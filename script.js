const form = document.getElementById('emiForm');
const amountInput = document.getElementById('loanAmount');
const rateInput = document.getElementById('interestRate');
const tenureInput = document.getElementById('tenure');
const amountRange = document.getElementById('amountRange');
const rateRange = document.getElementById('rateRange');
const tenureRange = document.getElementById('tenureRange');
const errorMessage = document.getElementById('errorMessage');

const currency = value => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', minimumFractionDigits: 2,
  maximumFractionDigits: 2
}).format(value);

function syncRange(input, range) {
  input.addEventListener('input', () => {
    if (input.value !== '') range.value = input.value;
    if (input === tenureInput) updateMonths();
  });
  range.addEventListener('input', () => {
    input.value = range.value;
    if (input === tenureInput) updateMonths();
  });
}
syncRange(amountInput, amountRange);
syncRange(rateInput, rateRange);
syncRange(tenureInput, tenureRange);

function updateMonths() {
  const years = Number(tenureInput.value);
  document.getElementById('monthsHint').textContent =
    Number.isFinite(years) && years > 0 ? Math.round(years * 12) : '—';
}
function setText(id, value) {
  document.getElementById(id).textContent = value;
}
function calculateEMI(event) {
  if (event) event.preventDefault();
  const principal = Number(amountInput.value);
  const annualRate = Number(rateInput.value);
  const years = Number(tenureInput.value);

  if (!amountInput.value || !rateInput.value || !tenureInput.value ||
      !Number.isFinite(principal) || !Number.isFinite(annualRate) ||
      !Number.isFinite(years) || principal <= 0 || annualRate < 0 ||
      annualRate > 50 || years <= 0 || years > 30) {
    errorMessage.textContent = 'Enter a loan amount above 0, an interest rate from 0 to 50%, and a tenure from 1 to 30 years.';
    return;
  }

  errorMessage.textContent = '';
  const months = Math.round(years * 12);
  const monthlyRate = annualRate / 1200;
  const emi = monthlyRate === 0
    ? principal / months
    : principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
      (Math.pow(1 + monthlyRate, months) - 1);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;
  const principalShare = principal / totalPayment * 100;
  const interestShare = totalInterest / totalPayment * 100;

  setText('emiResult', currency(emi));
  setText('principalResult', currency(principal));
  setText('interestResult', currency(totalInterest));
  setText('totalResult', currency(totalPayment));
  setText('resultMonths', months);
  setText('principalPercent', principalShare.toFixed(1) + '%');
  setText('principalLegend', principalShare.toFixed(1) + '%');
  setText('interestLegend', interestShare.toFixed(1) + '%');
  document.getElementById('donut').style.background =
    `conic-gradient(#36c6a1 0 ${principalShare}%, #6d8cff ${principalShare}% 100%)`;
  setText('monthsHint', months);
}

form.addEventListener('submit', calculateEMI);

document.getElementById('resetBtn').addEventListener('click', () => {
  amountInput.value = 500000;
  rateInput.value = 10;
  tenureInput.value = 5;
  amountRange.value = 500000;
  rateRange.value = 10;
  tenureRange.value = 5;
  errorMessage.textContent = '';
  updateMonths();
  calculateEMI();
});

updateMonths();
calculateEMI();
