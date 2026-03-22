/**
 * Famous Quote Generator Logic
 * Satisfies Q6: Random selection from 10 locally stored quotes
 */

// Local data structure containing exactly 10 quotes
const quoteList = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
    { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
    { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt" }
];

// Grabbing the HTML elements as JavaScript objects (Requirement Q4)
const displayBtn = document.getElementById('quote-btn');
const textElement = document.getElementById('quote-text');
const authorElement = document.getElementById('quote-author');

/**
 * Arrow function to handle the random selection and UI update (Requirement Q5)
 */
const showRandomQuote = () => {
    // Generate a random index between 0 and 9
    const randomIndex = Math.floor(Math.random() * quoteList.length);
    const selected = quoteList[randomIndex];

    // Dynamic update to the webpage
    textElement.innerText = `"${selected.text}"`;
    authorElement.innerText = `- ${selected.author}`;
};

// Event listener for the left-click interaction
displayBtn.addEventListener('click', showRandomQuote);