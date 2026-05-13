let price = 3.26;

let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100]
];

const denom = [
  { name: 'ONE HUNDRED', value: 10000 },
  { name: 'TWENTY', value: 2000 },
  { name: 'TEN', value: 1000 },
  { name: 'FIVE', value: 500 },
  { name: 'ONE', value: 100 },
  { name: 'QUARTER', value: 25 },
  { name: 'DIME', value: 10 },
  { name: 'NICKEL', value: 5 },
  { name: 'PENNY', value: 1 }
];

const cashInput = document.getElementById('cash');
const changeDue = document.getElementById('change-due');
const purchaseBtn = document.getElementById('purchase-btn');

purchaseBtn.addEventListener('click', () => {
  const cash = parseFloat(cashInput.value);
  if (isNaN(cash) || cash < 0) {
    alert('Please enter a valid cash amount');
    return;
  }
  if (cash < price) {
    alert('Customer does not have enough money to purchase the item');
    return;
  }
  if (cash === price) {
    changeDue.textContent = 'No change due - customer paid with exact cash';
    return;
  }
  let changeDueCents = Math.round((cash - price) * 100);
  let totalCidCents = Math.round(cid.reduce((sum, [, amount]) => sum + amount, 0) * 100);
  if (totalCidCents < changeDueCents) {
    changeDue.textContent = 'Status: INSUFFICIENT_FUNDS';
    return;
  }
  let changeArr = [];
  let remainingChange = changeDueCents;
  for (let { name, value } of denom) {
    let cidAmountCents = Math.round(cid.find(([n]) => n === name)[1] * 100);
    let count = Math.floor(remainingChange / value);
    let use = Math.min(count, Math.floor(cidAmountCents / value));
    if (use > 0) {
      let amountCents = use * value;
      changeArr.push(`${name}: $${(amountCents / 100).toFixed(2)}`);
      remainingChange -= amountCents;
    }
  }
  if (remainingChange > 0) {
    changeDue.textContent = 'Status: INSUFFICIENT_FUNDS';
    return;
  }
  if (totalCidCents === changeDueCents) {
    changeDue.textContent = 'Status: CLOSED ' + changeArr.join(' ');
  } else {
    changeDue.textContent = 'Status: OPEN ' + changeArr.join(' ');
  }
});