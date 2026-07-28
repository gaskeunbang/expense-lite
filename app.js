// expense-lite v1.0
const app = document.getElementById('content');
app.textContent = 'App loaded.';

function tick() { seconds--; render(); }

let dark = localStorage.getItem('theme') === 'dark';
function toggleTheme() { dark = !dark; document.body.classList.toggle('dark', dark); }

let dark = localStorage.getItem('theme') === 'dark';
function toggleTheme() { dark = !dark; document.body.classList.toggle('dark', dark); }

// Timer logic
let seconds = 25 * 60;

document.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });

document.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });

document.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });

function randomQuote() { return quotes[Math.floor(Math.random()*quotes.length)]; }
