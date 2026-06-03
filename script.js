const button = document.getElementById("btn");
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("Author");

async function getQuote() {
    try {
       const response = await fetch("https://dummyjson.com/quotes/random");
const data = await response.json();

quoteText.textContent = data.quote;
authorText.textContent = data.author;

    } catch (error) {
        quoteText.textContent = "Could not load quote 😢";
        authorText.textContent = "";
        console.error(error);
    }
}

button.addEventListener("click", getQuote);