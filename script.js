const raceOrder = ["bubble", "selection", "insertion", "merge", "quick"];

const algorithms = {
  bubble: {
    name: "Bubble Sort",
    champion: "Bubble Tank",
    icon: "BT",
    color: "#24e8ff",
    attack: "Bubble Bash",
    description: "Compares neighbors and repeatedly pushes larger values toward the finish line.",
    complexity: "Best O(n) | Average O(n^2) | Worst O(n^2)",
    code: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}`,
    generator: bubbleSortSteps
  },
  selection: {
    name: "Selection Sort",
    champion: "Selection Hunter",
    icon: "SH",
    color: "#ffd166",
    attack: "Minimum Mark",
    description: "Searches the unsorted zone for the smallest value and places it up front.",
    complexity: "Best O(n^2) | Average O(n^2) | Worst O(n^2)",
    code: `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIndex = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        int temp = arr[i];
        arr[i] = arr[minIndex];
        arr[minIndex] = temp;
    }
}`,
    generator: selectionSortSteps
  },
  insertion: {
    name: "Insertion Sort",
    champion: "Insertion Rogue",
    icon: "IR",
    color: "#89ff7a",
    attack: "Slide Strike",
    description: "Builds a sorted section and slides each next value into the correct spot.",
    complexity: "Best O(n) | Average O(n^2) | Worst O(n^2)",
    code: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
    generator: insertionSortSteps
  },
  merge: {
    name: "Merge Sort",
    champion: "Merge Commander",
    icon: "MC",
    color: "#bd7cff",
    attack: "Divide Wave",
    description: "Splits the array into squads, sorts them, then merges them back together.",
    complexity: "Best O(n log n) | Average O(n log n) | Worst O(n log n)",
    code: `void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;
    int L[n1], R[n2];

    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else arr[k++] = R[j++];
    }

    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

void mergeSort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}`,
    generator: mergeSortSteps
  },
  quick: {
    name: "Quick Sort",
    champion: "Quick Ninja",
    icon: "QN",
    color: "#ff3d71",
    attack: "Pivot Cut",
    description: "Picks pivots, partitions the battlefield, and races through smaller subproblems.",
    complexity: "Best O(n log n) | Average O(n log n) | Worst O(n^2)",
    code: `int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }

    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pivotIndex = partition(arr, low, high);
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
}`,
    generator: quickSortSteps
  }
};

const elements = {
  raceTrack: document.querySelector("#raceTrack"),
  championRoster: document.querySelector("#championRoster"),
  codeAccordions: document.querySelector("#codeAccordions"),
  leaderboardList: document.querySelector("#leaderboardList"),
  battleLog: document.querySelector("#battleLog"),
  enemyWave: document.querySelector("#enemyWave"),
  sizeSlider: document.querySelector("#sizeSlider"),
  speedSlider: document.querySelector("#speedSlider"),
  sizeValue: document.querySelector("#sizeValue"),
  speedValue: document.querySelector("#speedValue"),
  fastToggle: document.querySelector("#fastToggle"),
  generateBtn: document.querySelector("#generateBtn"),
  startBtn: document.querySelector("#startBtn"),
  pauseBtn: document.querySelector("#pauseBtn"),
  resetBtn: document.querySelector("#resetBtn"),
  raceTitle: document.querySelector("#raceTitle"),
  battleText: document.querySelector("#battleText"),
  raceTimer: document.querySelector("#raceTimer"),
  winnerTitle: document.querySelector("#winnerTitle"),
  winnerReason: document.querySelector("#winnerReason"),
  codeDialog: document.querySelector("#codeDialog"),
  codeDialogTitle: document.querySelector("#codeDialogTitle"),
  codeDialogBody: document.querySelector("#codeDialogBody"),
  closeCodeBtn: document.querySelector("#closeCodeBtn")
};

let originalValues = [];
let racers = [];
let results = [];
let raceStartTime = 0;
let timerId = null;
let isRunning = false;
let isPaused = false;
let raceToken = 0;

init();

function init() {
  buildChampionRoster();
  buildCodeAccordions();
  bindEvents();
  generateRaceArray();
}

function buildChampionRoster() {
  elements.championRoster.innerHTML = "";
  raceOrder.forEach((key) => {
    const algorithm = algorithms[key];
    const card = document.createElement("article");
    card.className = "champion-card";
    card.dataset.champion = key;
    card.style.setProperty("--card-color", algorithm.color);
    card.innerHTML = `
      <div class="avatar">${algorithm.icon}</div>
      <h3>${algorithm.champion}</h3>
      <p>${algorithm.description}</p>
      <small>${algorithm.name} | ${algorithm.complexity}</small>
    `;
    elements.championRoster.append(card);
  });
}

function buildCodeAccordions() {
  elements.codeAccordions.innerHTML = "";
  raceOrder.forEach((key, index) => {
    const algorithm = algorithms[key];
    const details = document.createElement("details");
    details.className = "code-card";
    details.open = index === 0;
    details.innerHTML = `
      <summary>Study ${algorithm.champion}'s C code (${algorithm.name})</summary>
      <pre><code>${escapeHtml(algorithm.code)}</code></pre>
    `;
    elements.codeAccordions.append(details);
  });
}

function bindEvents() {
  elements.generateBtn.addEventListener("click", generateRaceArray);
  elements.startBtn.addEventListener("click", startRace);
  elements.pauseBtn.addEventListener("click", togglePause);
  elements.resetBtn.addEventListener("click", resetRace);
  elements.closeCodeBtn.addEventListener("click", () => elements.codeDialog.close());
  elements.codeDialog.addEventListener("click", (event) => {
    if (event.target === elements.codeDialog) elements.codeDialog.close();
  });
  elements.sizeSlider.addEventListener("input", () => {
    elements.sizeValue.textContent = elements.sizeSlider.value;
    generateRaceArray();
  });
  elements.speedSlider.addEventListener("input", updateSpeedLabel);
}

function generateRaceArray() {
  stopRace();
  const size = Number(elements.sizeSlider.value);
  originalValues = Array.from({ length: size }, () => randomNumber(8, 99));
  resetRacers();
  renderEnemyWave();
  renderRaceTrack();
  renderLeaderboard();
  renderRoster();
  setWinner("Ready at the line", "All five algorithms have the same unsorted numbers.");
  setRaceText("Numbers generated. Start the race to see who sorts fastest.");
  logRace("New shared number set generated for every algorithm.");
}

function resetRace() {
  stopRace();
  resetRacers();
  renderRaceTrack();
  renderLeaderboard();
  renderRoster();
  setWinner("Race reset", "Every lane is back to the original generated numbers.");
  setRaceText("Ready for another simultaneous race.");
  logRace("Race reset. Finish board cleared.");
}

function resetRacers() {
  results = [];
  racers = raceOrder.map((key) => {
    const algorithm = algorithms[key];
    const generator = algorithm.generator([...originalValues]);
    return {
      key,
      algorithm,
      generator,
      values: [...originalValues],
      states: {},
      stats: createStats(),
      steps: 0,
      completed: false,
      finishMs: null,
      lastMessage: "Waiting at the start line."
    };
  });
  elements.raceTimer.textContent = "0.00s";
}

async function startRace() {
  if (isRunning) return;
  isRunning = true;
  isPaused = false;
  raceToken += 1;
  const token = raceToken;
  raceStartTime = performance.now();
  elements.startBtn.disabled = true;
  elements.generateBtn.disabled = true;
  elements.pauseBtn.textContent = "Pause";
  setWinner("Race live", "The first sorted lane wins by finish time.");
  setRaceText("All lanes are moving at once. Watch who reaches sorted order first.");
  logRace("Race started. Five algorithms are sorting together.");
  renderRoster();
  startTimer();

  while (isRunning && racers.some((racer) => !racer.completed)) {
    if (token !== raceToken) return;
    await waitWhilePaused(token);
    if (token !== raceToken) return;

    tickRacers();
    renderRaceTrack();
    renderLeaderboard();
    renderRoster();
    await sleep(getDelay());
  }

  if (token === raceToken) finishRace();
}

function tickRacers() {
  racers.forEach((racer) => {
    if (racer.completed) return;
    racer.states = {};
    const next = racer.generator.next();
    if (next.done) {
      completeRacer(racer);
      return;
    }
    applyStepToRacer(racer, next.value);
  });
}

function applyStepToRacer(racer, step) {
  if (step.array) racer.values = [...step.array];
  if (step.split) mark(racer, step.split, "split");
  if (step.pivot !== undefined) mark(racer, [step.pivot], "pivot");
  if (step.compare) {
    racer.stats.comparisons += 1;
    mark(racer, step.compare, "compare");
  }
  if (step.swap) {
    racer.stats.writes += 1;
    racer.stats.moves += 1;
    mark(racer, step.swap, "swap");
  }
  if (step.write !== undefined) {
    racer.stats.writes += 1;
    racer.stats.moves += 1;
    mark(racer, [step.write], "write");
  }
  if (step.sorted) mark(racer, step.sorted, "sorted");
  racer.steps += 1;
  racer.lastMessage = step.message || `${racer.algorithm.champion} keeps sorting.`;
}

function completeRacer(racer) {
  racer.completed = true;
  racer.finishMs = performance.now() - raceStartTime;
  racer.states = Object.fromEntries(racer.values.map((_, index) => [index, "sorted"]));
  results.push({
    key: racer.key,
    champion: racer.algorithm.champion,
    algorithm: racer.algorithm.name,
    color: racer.algorithm.color,
    finishMs: racer.finishMs,
    steps: racer.steps,
    comparisons: racer.stats.comparisons,
    writes: racer.stats.writes,
    sorted: isSorted(racer.values)
  });

  const place = results.length;
  if (place === 1) {
    document.documentElement.style.setProperty("--champion", racer.algorithm.color);
    setWinner(`${racer.algorithm.champion} is winning!`, `${racer.algorithm.name} reached sorted order first in ${formatTime(racer.finishMs)}.`);
  }
  logRace(`#${place}: ${racer.algorithm.champion} finished in ${formatTime(racer.finishMs)} after ${racer.steps} visible steps.`);
}

function finishRace() {
  stopTimer();
  isRunning = false;
  elements.startBtn.disabled = false;
  elements.generateBtn.disabled = false;
  const winner = results[0];
  if (winner) {
    setWinner(`${winner.champion} wins!`, `${winner.algorithm} sorted the shared numbers fastest: ${formatTime(winner.finishMs)}, ${winner.steps} steps, ${winner.comparisons} comparisons.`);
    setRaceText(`Race complete. ${winner.champion} crossed the sorted finish line first.`);
    logRace(`${winner.champion} wins the simultaneous sorting race.`);
  }
  renderRaceTrack();
  renderLeaderboard();
  renderRoster();
}

function renderRaceTrack() {
  elements.raceTrack.innerHTML = "";
  racers.forEach((racer) => {
    const lane = document.createElement("article");
    lane.className = `race-lane ${racer.completed ? "finished" : ""}`;
    lane.style.setProperty("--lane-color", racer.algorithm.color);
    lane.innerHTML = `
      <span class="finish-badge">${getPlaceLabel(racer)}</span>
      <div class="lane-top">
        <div class="lane-name">
          <div class="avatar">${racer.algorithm.icon}</div>
          <div>
            <h3>${racer.algorithm.champion}</h3>
            <small>${racer.algorithm.name} | ${racer.algorithm.attack}</small>
          </div>
        </div>
        <div class="tile-row">
          ${racer.values.map((value, index) => `<span class="tile ${racer.states[index] || ""}">${value}</span>`).join("")}
        </div>
        <div class="lane-stats">
          <span>Time<strong>${racer.finishMs === null ? getLiveTime() : formatTime(racer.finishMs)}</strong></span>
          <span>Speed<strong>${getSpeedText(racer)}</strong></span>
          <span>Comparisons<strong>${racer.stats.comparisons}</strong></span>
          <span>Writes<strong>${racer.stats.writes}</strong></span>
        </div>
      </div>
      <div class="progress-wrap">
        <div class="progress"><i style="width: ${getProgress(racer)}%"></i></div>
        <span class="progress-label">${Math.round(getProgress(racer))}% sorted</span>
      </div>
    `;
    elements.raceTrack.append(lane);
  });
}

function renderEnemyWave() {
  elements.enemyWave.innerHTML = "";
  originalValues.forEach((value) => {
    const cell = document.createElement("span");
    cell.className = "enemy-cell";
    cell.textContent = value;
    elements.enemyWave.append(cell);
  });
}

function renderLeaderboard() {
  elements.leaderboardList.innerHTML = "";
  results.forEach((result, index) => {
    elements.leaderboardList.append(createLeaderRow(result, index + 1, false));
  });

  racers
    .filter((racer) => !racer.completed)
    .forEach((racer) => {
      elements.leaderboardList.append(createLeaderRow({
        key: racer.key,
        champion: racer.algorithm.champion,
        algorithm: racer.algorithm.name,
        finishMs: null,
        steps: racer.steps
      }, "-", true));
    });
}

function createLeaderRow(result, rank, pending) {
  const row = document.createElement("li");
  row.className = `leader-row ${pending ? "pending" : ""}`;
  const algorithm = algorithms[result.key];
  row.innerHTML = `
    <span class="rank">${rank}</span>
    <span><b>${result.champion}</b><small>${pending ? "Racing..." : result.algorithm}</small></span>
    <button class="code-icon-btn" type="button" aria-label="Show ${result.champion} C code" title="Show C code">C</button>
    <span class="score-chip">${pending ? `${result.steps} steps so far` : `${formatTime(result.finishMs)} | ${result.steps} steps`}</span>
  `;
  row.querySelector(".code-icon-btn").addEventListener("click", () => openCodeDialog(algorithm));
  return row;
}

function openCodeDialog(algorithm) {
  elements.codeDialogTitle.textContent = `${algorithm.champion} - ${algorithm.name}`;
  elements.codeDialogBody.textContent = algorithm.code;
  elements.codeDialog.showModal();
}

function renderRoster() {
  document.querySelectorAll(".champion-card").forEach((card) => {
    const racer = racers.find((item) => item.key === card.dataset.champion);
    card.classList.toggle("racing", Boolean(isRunning && racer && !racer.completed));
    card.classList.toggle("complete", Boolean(racer && racer.completed));
  });
}

function startTimer() {
  stopTimer();
  timerId = setInterval(() => {
    elements.raceTimer.textContent = getLiveTime();
    if (isRunning && !isPaused) renderRaceTrack();
  }, 120);
}

function stopTimer() {
  if (timerId) clearInterval(timerId);
  timerId = null;
}

function togglePause() {
  if (!isRunning) return;
  isPaused = !isPaused;
  elements.pauseBtn.textContent = isPaused ? "Resume" : "Pause";
  setRaceText(isPaused ? "Race paused. Every algorithm freezes mid-sort." : "Race resumed. The sorting lanes are moving again.");
}

function stopRace() {
  raceToken += 1;
  isRunning = false;
  isPaused = false;
  stopTimer();
  elements.startBtn.disabled = false;
  elements.generateBtn.disabled = false;
  elements.pauseBtn.textContent = "Pause";
}

function setRaceText(text) {
  elements.battleText.textContent = text;
}

function setWinner(title, reason) {
  elements.winnerTitle.textContent = title;
  elements.winnerReason.textContent = reason;
}

function logRace(text) {
  const line = document.createElement("div");
  line.className = "log-line";
  line.textContent = text;
  elements.battleLog.prepend(line);
  while (elements.battleLog.children.length > 12) {
    elements.battleLog.lastElementChild.remove();
  }
}

function updateSpeedLabel() {
  const labels = {
    1: "Cinematic",
    2: "Slow",
    3: "Normal",
    4: "Fast",
    5: "Blitz"
  };
  elements.speedValue.textContent = labels[elements.speedSlider.value];
}

function getDelay() {
  if (elements.fastToggle.checked) return 12;
  const delays = { 1: 650, 2: 360, 3: 170, 4: 70, 5: 22 };
  return delays[elements.speedSlider.value];
}

function getLiveTime() {
  if (!isRunning) return "0.00s";
  return formatTime(performance.now() - raceStartTime);
}

function getSpeedText(racer) {
  const elapsedSeconds = Math.max(((racer.finishMs ?? (isRunning ? performance.now() - raceStartTime : 0)) / 1000), 0.1);
  return `${(racer.steps / elapsedSeconds).toFixed(1)}/s`;
}

function getProgress(racer) {
  if (racer.completed) return 100;
  const sortedPairs = racer.values.reduce((count, value, index, arr) => {
    if (index === 0 || arr[index - 1] <= value) return count + 1;
    return count;
  }, 0);
  return clamp((sortedPairs / racer.values.length) * 100, 0, 99);
}

function getPlaceLabel(racer) {
  const place = results.findIndex((result) => result.key === racer.key) + 1;
  if (!place) return "";
  if (place === 1) return "1st Finish";
  if (place === 2) return "2nd Finish";
  if (place === 3) return "3rd Finish";
  return `${place}th Finish`;
}

function createStats() {
  return { comparisons: 0, writes: 0, moves: 0 };
}

function mark(racer, indexes, state) {
  indexes.forEach((index) => {
    if (index >= 0 && index < racer.values.length) racer.states[index] = state;
  });
}

function isSorted(arr) {
  return arr.every((value, index) => index === 0 || arr[index - 1] <= value);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatTime(ms) {
  return `${(ms / 1000).toFixed(2)}s`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitWhilePaused(token) {
  while (isPaused && token === raceToken) {
    await sleep(100);
  }
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function* bubbleSortSteps(input) {
  const arr = [...input];
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - i - 1; j++) {
      yield { array: arr, compare: [j, j + 1], message: "Bubble compares two neighboring boxes." };
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        yield { array: arr, swap: [j, j + 1], message: "Bubble swaps the larger box rightward." };
      }
    }
    yield { array: arr, sorted: [arr.length - i - 1], message: "Bubble locks one box at the end." };
    if (!swapped) break;
  }
  yield { array: arr, sorted: arr.map((_, index) => index), message: "Bubble finishes sorting." };
}

function* selectionSortSteps(input) {
  const arr = [...input];
  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;
    yield { array: arr, split: [i], message: "Selection starts scanning for the smallest box." };
    for (let j = i + 1; j < arr.length; j++) {
      yield { array: arr, compare: [minIndex, j], message: "Selection compares against the current minimum." };
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
        yield { array: arr, pivot: minIndex, message: "Selection marks a new minimum." };
      }
    }
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      yield { array: arr, swap: [i, minIndex], message: "Selection places the minimum box in front." };
    }
    yield { array: arr, sorted: range(0, i), message: "Selection expands the sorted section." };
  }
  yield { array: arr, sorted: arr.map((_, index) => index), message: "Selection finishes sorting." };
}

function* insertionSortSteps(input) {
  const arr = [...input];
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    yield { array: arr, pivot: i, sorted: range(0, i - 1), message: "Insertion picks the next box." };
    while (j >= 0 && arr[j] > key) {
      yield { array: arr, compare: [j, j + 1], message: "Insertion compares with the sorted left side." };
      arr[j + 1] = arr[j];
      yield { array: arr, write: j + 1, message: "Insertion shifts a box right." };
      j--;
    }
    arr[j + 1] = key;
    yield { array: arr, write: j + 1, sorted: range(0, i), message: "Insertion drops the picked box into place." };
  }
  yield { array: arr, sorted: arr.map((_, index) => index), message: "Insertion finishes sorting." };
}

function* mergeSortSteps(input) {
  const arr = [...input];
  yield* mergeSortRange(arr, 0, arr.length - 1);
  yield { array: arr, sorted: arr.map((_, index) => index), message: "Merge finishes sorting." };
}

function* mergeSortRange(arr, left, right) {
  if (left >= right) return;
  const mid = Math.floor((left + right) / 2);
  yield { array: arr, split: range(left, right), message: "Merge splits a box group." };
  yield* mergeSortRange(arr, left, mid);
  yield* mergeSortRange(arr, mid + 1, right);

  const leftPart = arr.slice(left, mid + 1);
  const rightPart = arr.slice(mid + 1, right + 1);
  let i = 0;
  let j = 0;
  let k = left;

  while (i < leftPart.length && j < rightPart.length) {
    yield { array: arr, compare: [left + i, mid + 1 + j], message: "Merge compares the front boxes of two groups." };
    arr[k] = leftPart[i] <= rightPart[j] ? leftPart[i++] : rightPart[j++];
    yield { array: arr, write: k, split: range(left, right), message: "Merge writes the smaller box back." };
    k++;
  }

  while (i < leftPart.length) {
    arr[k] = leftPart[i++];
    yield { array: arr, write: k, split: range(left, right), message: "Merge writes the remaining left boxes." };
    k++;
  }

  while (j < rightPart.length) {
    arr[k] = rightPart[j++];
    yield { array: arr, write: k, split: range(left, right), message: "Merge writes the remaining right boxes." };
    k++;
  }
}

function* quickSortSteps(input) {
  const arr = [...input];
  yield* quickSortRange(arr, 0, arr.length - 1);
  yield { array: arr, sorted: arr.map((_, index) => index), message: "Quick finishes sorting." };
}

function* quickSortRange(arr, low, high) {
  if (low > high) return;
  if (low === high) {
    yield { array: arr, sorted: [low], message: "Quick skips a single box." };
    return;
  }

  const pivot = arr[high];
  let i = low - 1;
  yield { array: arr, pivot: high, split: range(low, high), message: "Quick chooses a pivot box." };

  for (let j = low; j < high; j++) {
    yield { array: arr, compare: [j, high], pivot: high, message: "Quick compares a box with the pivot." };
    if (arr[j] < pivot) {
      i++;
      if (i !== j) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        yield { array: arr, swap: [i, j], pivot: high, message: "Quick swaps a smaller box left." };
      }
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  yield { array: arr, swap: [i + 1, high], sorted: [i + 1], message: "Quick places the pivot box." };
  yield* quickSortRange(arr, low, i);
  yield* quickSortRange(arr, i + 2, high);
}

function range(start, end) {
  if (end < start) return [];
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}
