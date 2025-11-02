let drawer = document.getElementById('drawer');
let changeDisplay = document.getElementById('change-due');
let price = 1.87;
let checkbtn = document.getElementById('purchase-btn');

const currency = [
  ["PENNY", 0.01],
  ["NICKEL", 0.05],
  ["DIME", 0.1],
  ["QUARTER", 0.25],
  ["ONE", 1],
  ["FIVE", 5],
  ["TEN", 10],
  ["TWENTY", 20],
  ["ONE HUNDRED", 100]
];

let cid = [
  ['PENNY', 1.01],
  ['NICKEL', 2.05],
  ['DIME', 3.1],
  ['QUARTER', 4.25],
  ['ONE', 90],
  ['FIVE', 55],
  ['TEN', 20],
  ['TWENTY', 60],
  ['ONE HUNDRED', 100]
];

window.onload = () => {
  displayDrawer();
  document.getElementById('price').innerHTML = price
}

function displayDrawer() {
  drawer.innerHTML = "";
  cid.forEach((element) => {
    let item = document.createElement("p");
    item.innerHTML = `${element[0]}: ${element[1]}`;
    drawer.appendChild(item);
  });
}

function calculateTotal(cid) {
  let total = 0;
  for (let x of cid) {
    total += x[1];
  }
  return parseFloat(total.toFixed(2));
}

function makeChange(change, cid, currency) {
  let result = [];
  let currencyList = [...currency].sort((a, b) => b[1] - a[1]);

  for (let [name, value] of currencyList) {
    let count = 0;
    let drawerEntry = cid.find(c => c[0] === name);
    let available = drawerEntry[1];

    while (change >= value && available >= value) {
      change = parseFloat((change - value).toFixed(2));
      available = parseFloat((available - value).toFixed(2));
      count++;
    }

    drawerEntry[1] = available;

    if (count > 0) {
      result.push([name, count, (count * value).toFixed(2)]); // name, qty, total
    }
  }
  return { changeLeft: change, result };
}

// ✅ Main function
function dispenseChange()  {
  let cash = parseFloat(document.getElementById('cash-input').value);
  let change = parseFloat((cash - price).toFixed(2));
  let totalChange = calculateTotal(cid);

  // Clear previous output
  changeDisplay.innerHTML = "";

  let text = document.createElement('p');

  let { changeLeft, result } = makeChange(change, cid, currency);
  
 switch (true) {
  case (change < 0):
    window.alert( "Customer provided too little cash");
    break;

  case (change === 0):
    text.innerHTML = "No change needed";
    changeDisplay.appendChild(text);
    break;

  case (change > totalChange):
    text.innerHTML = "INSUFFICIENT_FUNDS";
    changeDisplay.appendChild(text);
    break;

  case (changeLeft > 0):
    text.innerHTML = "INSUFFICIENT_FUNDS"; // Could not dispense exact change
    changeDisplay.appendChild(text);
    break;

  case (change < totalChange):
    let output = "Status: OPEN";
    result.forEach(([name, total]) => {
      output += ` ${name}: $${parseFloat(total).toFixed(2)}`;
    });
    changeDisplay.innerHTML = output;
    displayDrawer();
    break;
  case (change === totalChange) :
    output = "Status: CLOSED";
    result.forEach(([name, total]) => {
      output += ` ${name}: $${parseFloat(total).toFixed(2)}`;
    });
    changeDisplay.innerHTML = output;
    drawer.innerHTML = "";
    break;
  
    default:
      text.innerHTML = "CLOSED";
      drawer.innerHTML = "";
  }
 
}

checkbtn.addEventListener('click',dispenseChange);
