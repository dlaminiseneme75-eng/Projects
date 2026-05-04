const currencyList = {
    "USD": "United States",
    "INR": "India",
    "EUR": "Eurozone",
    "GBP": "United Kingdom",
    "JPY": "Japan",
    "AUD": "Australia",
    "CAD": "Canada",
    "CHF": "Switzerland",
    "CNY": "China",
    "SGD": "Singapore",
    "NZD": "New Zealand",
    "AED": "UAE",
    "ZAR": "South Africa",
    "RUB": "Russia",
    "BRL": "Brazil",
    "HKD": "Hong Kong",
    "KRW": "South Korea",
    "THB": "Thailand"
};

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const resultBox = document.getElementById("result");
const historyBox = document.createElement("div");
const rateBox = document.createElement("p");

for (let code in currencyList) {
    let option1 = document.createElement("option");
    option1.value = code;
    option1.text = `${currencyList[code]} (${code})`;
    let option2 = document.createElement("option");
    option2.value = code;
    option2.text = `${currencyList[code]} (${code})`;
    fromCurrency.add(option1);
    toCurrency.add(option2);
}

fromCurrency.value = "USD";
toCurrency.value = "INR";

document.getElementById("swap").addEventListener("click", () => {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    showRate();
});

document.getElementById("convertBtn").addEventListener("click", convertCurrency);

async function convertCurrency() {
    let amount = document.getElementById("amount").value;
    let from = fromCurrency.value;
    let to = toCurrency.value;
    if (amount === "" || amount <= 0) {
        resultBox.innerText = "⚠ Enter valid amount";
        return;
    }
    try {
        let url = `https://open.er-api.com/v6/latest/${from}`;
        let response = await fetch(url);
        let data = await response.json();
        let rate = data.rates[to];
        let result = amount * rate;
        resultBox.innerText = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
        addToHistory(`${amount} ${from} → ${result.toFixed(2)} ${to}`);
    } catch (error) {
        resultBox.innerText = "❌ Error fetching data";
    }
}

historyBox.className = "result-box";
historyBox.style.marginTop = "15px";
historyBox.innerHTML = "<h3>History</h3>";
document.querySelector(".container").appendChild(historyBox);

function addToHistory(entry) {
    let p = document.createElement("p");
    p.innerText = entry;
    historyBox.appendChild(p);
    if (historyBox.childNodes.length > 6) {
        historyBox.removeChild(historyBox.childNodes[2]);
    }
}

const resetBtn = document.createElement("button");
resetBtn.innerText = "Reset Converter";
resetBtn.className = "reset-btn";
document.querySelector(".container").appendChild(resetBtn);

resetBtn.addEventListener("click", () => {
    document.getElementById("amount").value = "";
    resultBox.innerText = "";
    fromCurrency.value = "USD";
    toCurrency.value = "INR";
    historyBox.innerHTML = "<h3>History</h3>";
    rateBox.innerText = "";
});

rateBox.className = "rate-box";
document.querySelector(".container").appendChild(rateBox);

async function showRate() {
    let from = fromCurrency.value;
    let to = toCurrency.value;
    try {
        let url = `https://open.er-api.com/v6/latest/${from}`;
        let response = await fetch(url);
        let data = await response.json();
        let rate = data.rates[to];
        rateBox.innerText = `1 ${from} = ${rate.toFixed(2)} ${to}`;
    } catch {
        rateBox.innerText = "";
    }
}

fromCurrency.addEventListener("change", showRate);
toCurrency.addEventListener("change", showRate);
showRate();
