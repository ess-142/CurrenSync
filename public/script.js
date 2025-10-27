const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");

// ===============================
//  Load currencies from backend
// ===============================
async function loadCurrencies() {
  try {
    const res = await fetch("/api/currencies");
    const data = await res.json();

    if (!res.ok || !data.currencies) {
      throw new Error("Invalid currency data");
    }

    // Sort and populate dropdowns
    data.currencies.sort().forEach(currency => {
      const opt1 = document.createElement("option");
      const opt2 = document.createElement("option");

      opt1.value = opt2.value = currency;
      opt1.textContent = opt2.textContent = currency;

      fromCurrency.appendChild(opt1);
      toCurrency.appendChild(opt2);
    });

    // Default selections
    fromCurrency.value = "USD";
    toCurrency.value = "KES";
  } catch (err) {
    console.error("❌ Error loading currencies:", err);
    result.style.color = "red";
    result.textContent = "⚠️ Failed to load currency list.";
  }
}

// ===============================
//  Handle conversion
// ===============================
convertBtn.addEventListener("click", async () => {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amt = parseFloat(amount.value);

  // Validate amount
  if (!amt || amt <= 0) {
    result.style.color = "red";
    result.textContent = "⚠️ Please enter a valid amount.";
    return;
  }

  try {
    // Fetch conversion from backend
    const res = await fetch(`/api/convert?from=${from}&to=${to}&amount=${amt}`);
    const data = await res.json();

    if (!res.ok) {
      result.style.color = "red";
      result.textContent = `❌ ${data.error || "Server error."}`;
      return;
    }

    if (data.result) {
      result.style.color = "green";
      result.textContent = `✅ ${amt.toFixed(2)} ${from} = ${data.result} ${to}`;
    } else {
      result.style.color = "orange";
      result.textContent = "⚠️ Conversion failed.";
    }
  } catch (err) {
    console.error("❌ Error converting:", err);
    result.style.color = "red";
    result.textContent = "⚠️ Server error. Please try again.";
  }
});

// Load currencies on page load
loadCurrencies();
