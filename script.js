function calculateAlpha() {
  const T = parseFloat(document.getElementById("T").value);
  const Tref = parseFloat(document.getElementById("Tref").value);
  const Rref = parseFloat(document.getElementById("Rref").value);
  const R = parseFloat(document.getElementById("R").value);

  const resultDiv = document.getElementById("result");

  if (isNaN(T) || isNaN(Tref) || isNaN(Rref) || isNaN(R)) {
    resultDiv.innerText = "Please enter all values";
    return;
  }

  if (T === Tref) {
    resultDiv.innerText = "T must be different from Tref";
    return;
  }

  const alpha = (R - Rref) / (Rref * (T - Tref));

  resultDiv.innerText = `α = ${alpha.toExponential(4)} per °C`;
}
