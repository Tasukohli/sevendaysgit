async function loadQuote() {
    try {
        const response = await fetch("https://api.quotable.io/random");
        const data = await response.json();

        document.getElementById("quoteText").innerText = `"${data.content}"`;
    } catch (error) {
        document.getElementById("quoteText").innerText = "Error loading quote. Try again.";
    }
}

loadQuote();
