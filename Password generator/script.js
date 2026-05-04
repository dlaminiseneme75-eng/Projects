const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+[]{}|;:,.<>?";

function getRandomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

function generatePassword(length, useUpper, useLower, useNumbers, useSymbols) {
  let charPool = "";
  if (useUpper) charPool += upperCase;
  if (useLower) charPool += lowerCase;
  if (useNumbers) charPool += numbers;
  if (useSymbols) charPool += symbols;
  if (charPool === "") return "Select at least one option";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += getRandomChar(charPool);
  }
  return password;
}

document.addEventListener("DOMContentLoaded", () => {
  const generateBtn = document.getElementById("generateBtn");
  const copyBtn = document.getElementById("copyBtn");

  generateBtn.addEventListener("click", () => {
    let length = document.getElementById("length").value;
    let useUpper = document.getElementById("upper").checked;
    let useLower = document.getElementById("lower").checked;
    let useNumbers = document.getElementById("number").checked;
    let useSymbols = document.getElementById("symbol").checked;
    let pwd = generatePassword(length, useUpper, useLower, useNumbers, useSymbols);
    document.getElementById("result").innerText = pwd;
  });

  copyBtn.addEventListener("click", () => {
    let pwd = document.getElementById("result").innerText;
    if (pwd && pwd !== "Select at least one option" && pwd !== "Your password will appear here") {
      navigator.clipboard.writeText(pwd);
      alert("Password copied!");
    }
  });
});
