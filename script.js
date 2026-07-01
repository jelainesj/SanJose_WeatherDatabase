const form = document.getElementById("weatherForm");
const resultBox = document.getElementById("resultBox");


form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    location: document.getElementById("location").value,
    temperature: document.getElementById("temperature").value,
    humidity: document.getElementById("humidity").value,
    condition: document.getElementById("condition").value
  };

  
  if (data.name.length < 2) {
    alert("Name too short");
    return;
  }

  if (data.temperature < -20 || data.temperature > 60) {
    alert("Invalid temperature range");
    return;
  }

  try {
    const response = await fetch("https://script.google.com/macros/s/AKfycbwQKoLdLFM0AwLmeCvTVikYplsVbfmsKmgBr2pZrZRX-ARxCbkQCxuV7X1vLmMP7nl1GA/exec", {
      method: "POST",
      body: JSON.stringify(data)
    });

    const result = await response.json();


    resultBox.innerHTML = `
      <h2>Risk Level: ${result.risk}</h2>
      <p>${result.recommendation}</p>
    `;

  } catch (error) {
    resultBox.innerHTML = "Error connecting to server.";
  }
});