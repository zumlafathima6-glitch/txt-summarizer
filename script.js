const inputText = document.getElementById("inputText");
const charCount = document.getElementById("charCount");
const summarizeBtn = document.getElementById("summarizeBtn");
const summaryOutput = document.getElementById("summaryOutput");
const loader = document.querySelector(".loader");
const btnText = document.querySelector(".btn-text");

// Update character count dynamically
inputText.addEventListener("input", () => {
    charCount.innerText = `${inputText.value.length} characters`;
});

// Handle summarize button click
summarizeBtn.addEventListener("click", () => {
    const text = inputText.value.trim();

    if (!text) {
        alert("Please enter some text!");
        return;
    }

    loader.style.display = "block";
    btnText.style.visibility = "hidden";
    summaryOutput.innerText = "Summarizing...";

    // ✅ FINAL Render backend URL
    fetch("https://ai-summarizer-to8g.onrender.com/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
    })
    .then(res => res.json())
    .then(data => {
        summaryOutput.innerText = data.summary;
    })
    .catch(err => {
        console.error(err);
        summaryOutput.innerText = "❌ Error connecting to server.";
    })
    .finally(() => {
        loader.style.display = "none";
        btnText.style.visibility = "visible";
    });
});
