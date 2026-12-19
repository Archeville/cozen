// Remplace les URLs ci-dessous par tes vrais liens Stripe et PayPal
const PAYMENT_LINKS = {
  stripe: {
    1: "https://buy.stripe.com/TON_LIEN_0_20S",    // 0,50 €
    2: "https://buy.stripe.com/TON_LIEN_21_40S",   // 1,00 €
    3: "https://buy.stripe.com/TON_LIEN_41_60S",   // 1,50 €
    4: "https://buy.stripe.com/TON_LIEN_61_80S",   // 2,00 €
    5: "https://buy.stripe.com/TON_LIEN_81_100S",  // 2,50 €
    6: "https://buy.stripe.com/TON_LIEN_101_120S", // 3,00 €
    7: "https://buy.stripe.com/TON_LIEN_121_140S", // 3,50 €
    8: "https://buy.stripe.com/TON_LIEN_141_160S", // 4,00 €
    9: "https://buy.stripe.com/TON_LIEN_161_180S", // 4,50 €
  },
  paypal: {
    1: "https://www.paypal.com/paypalme/TON_PSEUDO/0.50EUR",
    2: "https://www.paypal.com/paypalme/TON_PSEUDO/1.00EUR",
    3: "https://www.paypal.com/paypalme/TON_PSEUDO/1.50EUR",
    4: "https://www.paypal.com/paypalme/TON_PSEUDO/2.00EUR",
    5: "https://www.paypal.com/paypalme/TON_PSEUDO/2.50EUR",
    6: "https://www.paypal.com/paypalme/TON_PSEUDO/3.00EUR",
    7: "https://www.paypal.com/paypalme/TON_PSEUDO/3.50EUR",
    8: "https://www.paypal.com/paypalme/TON_PSEUDO/4.00EUR",
    9: "https://www.paypal.com/paypalme/TON_PSEUDO/4.50EUR",
  },
};

const STEP_SECONDS = 20;
const PRICE_PER_STEP = 0.5;
const MAX_SECONDS = 180;
const MAX_TIER = MAX_SECONDS / STEP_SECONDS; // 9 paliers

const rangeInput = document.getElementById("duration-range");
const numberInput = document.getElementById("duration-input");
const minusBtn = document.getElementById("minus-btn");
const plusBtn = document.getElementById("plus-btn");
const tierLabel = document.getElementById("tier-label");
const durationFormatted = document.getElementById("duration-formatted");
const priceDisplay = document.getElementById("price-display");
const orderBtn = document.getElementById("order-btn");
const statusMsg = document.getElementById("status-msg");

function clampSeconds(raw) {
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed)) return 0;
  return Math.max(0, Math.min(MAX_SECONDS, parsed));
}

function getTier(sec) {
  if (sec <= 20) return 1;
  return Math.min(MAX_TIER, Math.ceil(sec / STEP_SECONDS));
}

function getTierRange(tier) {
  const start = tier === 1 ? 0 : (tier - 1) * STEP_SECONDS + 1;
  const end = tier * STEP_SECONDS;
  return `${start}–${end} s`;
}

function formatDuration(sec) {
  const min = Math.floor(sec / 60);
  const rem = sec % 60;
  if (min === 0) return `${rem} s`;
  if (rem === 0) return `${min} min`;
  return `${min} min ${rem} s`;
}

function formatPrice(value) {
  return value.toFixed(2).replace(".", ",") + " €";
}

function getSelectedMethod() {
  const checked = document.querySelector('input[name="payment"]:checked');
  return checked ? checked.value : "stripe";
}

function updateUI(seconds) {
  const clamped = clampSeconds(seconds);
  const tier = getTier(clamped);

  rangeInput.value = clamped;
  numberInput.value = clamped;
  durationFormatted.textContent = formatDuration(clamped);
  tierLabel.textContent = getTierRange(tier);
  priceDisplay.textContent = formatPrice(tier * PRICE_PER_STEP);
  statusMsg.textContent = "";
}

rangeInput.addEventListener("input", (e) => {
  updateUI(e.target.value);
});

numberInput.addEventListener("input", (e) => {
  if (e.target.value === "") return;
  const clamped = clampSeconds(e.target.value);
  const tier = getTier(clamped);
  rangeInput.value = clamped;
  durationFormatted.textContent = formatDuration(clamped);
  tierLabel.textContent = getTierRange(tier);
  priceDisplay.textContent = formatPrice(tier * PRICE_PER_STEP);
  statusMsg.textContent = "";
});

numberInput.addEventListener("blur", (e) => {
  updateUI(e.target.value);
});

minusBtn.addEventListener("click", () => {
  updateUI(clampSeconds(numberInput.value) - STEP_SECONDS);
});

plusBtn.addEventListener("click", () => {
  updateUI(clampSeconds(numberInput.value) + STEP_SECONDS);
});

orderBtn.addEventListener("click", () => {
  const seconds = clampSeconds(numberInput.value);
  const tier = getTier(seconds);
  const price = formatPrice(tier * PRICE_PER_STEP);
  const method = getSelectedMethod();
  const url = PAYMENT_LINKS[method][tier];

  if (!url || url.includes("TON_LIEN") || url.includes("TON_PSEUDO")) {
    statusMsg.textContent = `Mode test : ${method.toUpperCase()} — palier ${getTierRange(tier)} (${price}). Remplace le lien dans script.js pour activer la redirection.`;
    return;
  }

  window.location.href = url;
});

updateUI(20);
