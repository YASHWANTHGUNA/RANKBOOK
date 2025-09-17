// Memoized factorial with BigInt
let factCache = [1n];

function factorial(n) {
  if (factCache[n] !== undefined) return factCache[n];
  let result = factCache[factCache.length - 1];
  for (let i = factCache.length; i <= n; i++) {
    result *= BigInt(i);
    factCache[i] = result;
  }
  return factCache[n];
}

function permutations(freq, total) {
  let numerator = factorial(total);
  let denominator = 1n;
  for (let ch in freq) {
    denominator *= factorial(freq[ch]);
  }
  return numerator / denominator;
}

function getRank(word) {
  let arr = word.split("");
  let copy = [...arr].sort();
  let uniqueSorted = [...new Set(copy)];

  let freq = {};
  for (let ch of arr) {
    freq[ch] = (freq[ch] || 0) + 1;
  }

  let rank = 0n;
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    let ch = arr[i];
    for (let smaller of uniqueSorted) {
      if (smaller >= ch) break;
      if (freq[smaller] > 0) {
        freq[smaller]--;
        rank += permutations(freq, n - i - 1);
        freq[smaller]++;
      }
    }
    freq[ch]--;
    if (freq[ch] === 0) {
      uniqueSorted.splice(uniqueSorted.indexOf(ch), 1);
    }
  }

  return rank + 1n;
}

// Typing animation for heading
const titleText = "Word Rank Calculator";
const titleEl = document.getElementById("title");
titleEl.textContent = titleText;

// Floating circles generation
const circlesContainer = document.querySelector('.floating-circles');
for(let i =0; i<30; i++){
  let circle = document.createElement('span');
  circle.style.left = Math.random() * 100 + 'vw';
  circle.style.width = circle.style.height = (10 + Math.random()*20) + 'px';
  circle.style.animationDuration = (5 + Math.random()*10) + 's';
  circlesContainer.appendChild(circle);
}

// History array
let history = [];

// Animate rank count up
function animateRank(element, finalValue, color) {
  element.style.color = color;
  const finalNum = Number(finalValue); // convert BigInt to Number for animation
  let count = 0;
  const step = Math.max(finalNum / 50, 1); // ensure at least 1 increment

  let interval = setInterval(() => {
    count += step;
    if (count >= finalNum) {
      count = finalNum;
      clearInterval(interval);
    }
    element.textContent = `Rank: ${Math.floor(count)}`;
  }, 20);
}


// Event listener for button
document.getElementById("calculateBtn").addEventListener("click", () => {
  const input = document.getElementById("wordInput");
  let word = input.value.trim();
  if(word === ""){
    document.getElementById("result").textContent = "Please enter a word!";
    return;
  }

  let rank = getRank(word.toUpperCase());

  // Color based on value
  let color = "#4CAF50"; // green
  if(rank < 10n) color = "#4CAF50";
  else if(rank < 100n) color = "#FFA500"; // orange
  else color = "#FF0000"; // red

  animateRank(document.getElementById("result"), rank, color);

  // Add to history
  if(!history.includes(word.toUpperCase())){
    history.unshift(word.toUpperCase());
    const li = document.createElement("li");
    li.textContent = word.toUpperCase();
    li.addEventListener("click", () => {
      input.value = li.textContent;
      document.getElementById("calculateBtn").click();
    });
    document.getElementById("historyList").prepend(li);
  }
});


 