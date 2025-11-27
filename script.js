let history = [];

function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0) return false;

  const limit = Math.sqrt(n);
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function primeCheck() {
  const value = parseInt(document.getElementById("number").value);
  const resultDiv = document.getElementById("result");
  const historyList = document.getElementById("historyList");

  if (isNaN(value)) {
    resultDiv.style.display = "block";
    resultDiv.textContent = "Enter the valid number!";
    resultDiv.className = "result not-prime";
    return;
  }

  const prime = isPrime(value);
  resultDiv.style.display = "block";
  resultDiv.textContent = prime
    ? `${value} is prime number.`
    : `${value} is not prime number.`;
  resultDiv.className = "result " + (prime ? "prime" : "not-prime");

  history.unshift({ number: value, prime });
  if (history.length > 10) history.pop();

  historyList.innerHTML = "";
  history.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item.number;
    li.className = item.prime ? "prime-history" : "not-prime-history";
    historyList.appendChild(li);
  });
}

document.getElementById("darkToggle").addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
});

document.getElementById("number").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    primeCheck();
  }
});

document.getElementById("checkBtn").addEventListener("click", primeCheck);
