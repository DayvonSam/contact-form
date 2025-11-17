document.getElementById('contactForm').addEventListener('submit', function(e) {
e.preventDefault();

const name = document.getElementById('name').value;
const email = document.getElementById('email').value;


if (!name || !email) {
document.getElementById('status').innerText = 'Please fill out required fields.';
return;
}


document.getElementById('status').innerText = `Thank you, ${name}! Your message has been sent.`;
this.reset() })