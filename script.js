const title = document.getElementById('title');
const rainbowBtn = document.getElementById('rainbowBtn');
const normalBtn = document.getElementById('normalBtn');

rainbowBtn.addEventListener('click', () => {
    title.classList.add('rainbow');
});

normalBtn.addEventListener('click', () => {
    title.classList.remove('rainbow');
});