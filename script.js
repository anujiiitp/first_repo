"use strict";

function validateTerms(rawInput) {
  const text = String(rawInput ?? "").trim();

  if (text === "") {
    return { valid: false, message: "Enter the number of terms." };
  }

  if (!/^\d+$/.test(text)) {
    return { valid: false, message: "Enter a positive whole number." };
  }

  const number = BigInt(text);

  if (number < 1n) {
    return { valid: false, message: "Enter at least 1 term." };
  }

  if (number > 100n) {
    return { valid: false, message: "Enter no more than 100 terms." };
  }

  return { valid: true, value: Number(number), message: "" };
}

function generateFibonacci(numberOfTerms) {
  if (!Number.isInteger(numberOfTerms) || numberOfTerms < 1 || numberOfTerms > 100) {
    throw new RangeError("Number of terms must be an integer from 1 through 100.");
  }

  if (numberOfTerms === 1) {
    return ["0"];
  }

  const terms = ["0", "1"];

  let previous = 0n;
  let current = 1n;

  for (let index = 2; index < numberOfTerms; index += 1) {
    const next = previous + current;
    terms.push(next.toString());
    previous = current;
    current = next;
  }

  return terms;
}

function initializeFibonacciApp(documentObject) {
  const form = documentObject.querySelector("#fibonacci-form");
  const input = documentObject.querySelector("#term-count");
  const clearButton = documentObject.querySelector("#clear-button");
  const validationMessage = documentObject.querySelector("#validation-message");
  const output = documentObject.querySelector("#series-output");

  if (!form || !input || !clearButton || !validationMessage || !output) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const result = validateTerms(input.value);

    if (!result.valid) {
      output.textContent = "";
      validationMessage.textContent = result.message;
      input.setAttribute("aria-invalid", "true");
      return;
    }

    validationMessage.textContent = "";
    input.removeAttribute("aria-invalid");

    const terms = generateFibonacci(result.value);
    output.textContent = terms.join(", ");
  });

  clearButton.addEventListener("click", () => {
    input.value = "";
    input.removeAttribute("aria-invalid");
    validationMessage.textContent = "";
    output.textContent = "";
    input.focus();
  });
}

if (typeof document !== "undefined") {
  initializeFibonacciApp(document);
}
