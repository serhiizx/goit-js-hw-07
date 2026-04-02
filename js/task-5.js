function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const body = document.body;
const button = document.querySelector('button');
const p = document.querySelector('p span.color');

button.addEventListener('click', () => {
  const color = getRandomHexColor();

  body.style.backgroundColor = color;
  p.innerText = color;
});
