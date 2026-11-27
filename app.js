let score = 0;
let clicks = 0;
let clickPower = 1;
let upgradeCost = 10;
let achievementShown = false;

const scoreEl = document.getElementById('score');
const clicksEl = document.getElementById('clicks');
const clickBtn = document.getElementById('click-btn');
const upgradeBtn = document.getElementById('upgrade-btn');
const messages = document.getElementById('messages');

function updateUI() {
  scoreEl.textContent = score;
  clicksEl.textContent = clicks;
  upgradeBtn.textContent = 'Улучшение (' + upgradeCost + ')';
  upgradeBtn.disabled = score < upgradeCost;
}

clickBtn.addEventListener('click', () => {
  score += clickPower;
  clicks++;
  updateUI();
  checkAchievement();
});

upgradeBtn.addEventListener('click', () => {
  if (score >= upgradeCost) {
    score -= upgradeCost;
    clickPower++;
    upgradeCost *= 2;
    updateUI();
  }
});

function checkAchievement() {
  if (score >= 50 && !achievementShown) {
    achievementShown = true;
    const msg = document.createElement('div');
    msg.textContent = 'Ты в деле!';
    msg.classList.add('achievement');
    messages.appendChild(msg);
  }
}


updateUI();