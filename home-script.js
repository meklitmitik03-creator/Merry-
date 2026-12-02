// ==========================================================================
// 1. MOTIVATIONAL ROLLING DIALECTIC (50 SPEECHES ROTATING AUTOMATICALLY BY DAY)
// ==========================================================================
const fiveTenMotivationalSpeeches = [
    "Your health is an investment, not an expense. Keep shining today! ✨",
    "Small progress every single day adds up to big, beautiful results. 🌱",
    "Believe you can and you are already halfway there. You matter! 💙",
    "Drink your water, breathe deep, and take this moment one step at a time.",
    "Every day is a fresh calendar canvas to feed your body good energy. 🍎",
    "Your strength is measured by your willingness to keep moving forward.",
    "Be gentle with yourself. You are doing the absolute best you can.",
    "Self-care is how you take your power back. Enjoy your health today! 🧘‍♂️",
    "Your potential is endless. Go conquer your tasks step by step.",
    "A healthy outside starts from the inside. Listen to your body! 🥦",
    "Great things never come from comfort zones. Keep growing! 🚀",
    "Do something today that your future self will thank you for.",
    "One sip of water, one deep breath, one smile. Keep it simple.",
    "You are strong, you are beautiful, you are completely enough. 🌟",
    "Nourish your mind, protect your peace, and honor your routine.",
    "Your life is a beautiful journey. Celebrate your little wins today!",
    "Energy follows focus. Focus on your happiness and health right now.",
    "Happiness is a habit. Cultivate it today with a bright smile! 😄",
    "Everything you need to succeed is already inside you. Tap into it!",
    "Be the reason someone smiles today, starting with looking in the mirror!",
    "Your body deserves good food, clear water, and joyful movement. 🏃‍♂️",
    "The secret of forward progress is simply getting started today.",
    "Pause, reset, and look at how far you have come. Amazing work!",
    "Hydrate your thoughts with positivity and your body with pure water.",
    "There is power in calmness. Breathe in peace, breathe out worry.",
    "Every moment is an opportunity to change your path for the better.",
    "Rest when you need to, but never give up on your beautiful goals.",
    "You are writing an amazing story. Make today a beautiful chapter!",
    "Believe in the power of simple, tiny daily adjustments.",
    "Your mind is a garden. Plant happy, healthy thoughts today. 🌻",
    "Stay hydrated, stay focused, and remain absolutely unstoppable!",
    "A journey of a thousand miles begins with a single step. Keep going!",
    "No matter the weather outside, bring your own sunshine today! ☀️",
    "Your heart is resilient and full of boundless capability.",
    "Listen to your body. Give it movement, peace, and pure fuel.",
    "Focus on progress, never perfection. You are doing fantastic!",
    "May your day be filled with clear targets and calm moments.",
    "Drink some water right now. Your brain will thank you for it! 🥛",
    "You are a rare gem. Keep honoring your health schedules.",
    "Every sunset is an opportunity to reset your wonderful life goals.",
    "Today is yours to shape. Fill it with health, clarity, and smiles.",
    "Keep your face always toward the sunshine and shadows will fall behind.",
    "Your dedication to self-care is a beautiful thing to witness.",
    "An organized routine brings peace to a busy mind. Trust your chart!",
    "There is magic in taking slow, intentional actions today.",
    "You choose your path. Choose health, gratitude, and happiness.",
    "Be proud of every task you check off your master list today! ✔️",
    "The best time to look after your precious health is always right now.",
    "Stay patient. Great transformations happen line by line, day by day.",
    "You are loved, valued, and completely capable of greatness! 🏆"
];

function initializeDailyMotivation() {
    // Rotates smoothly automatically based on the calendar date index (1-31)
    const currentDayOfYear = new Date().getDate();
    const speechIndex = currentDayOfYear % fiveTenMotivationalSpeeches.length;
    document.getElementById('daily-motivation-quote').innerText = `"${fiveTenMotivationalSpeeches[speechIndex]}"`;
}

// ==========================================================================
// 2. WATER HYDRATION ENGINE (30 MIN RECURSIVE TIMER + SIP LOGGER)
// ==========================================================================
let waterCountdownSeconds = 30 * 60; // 30 minutes
let waterTimerIntervalId = null;

function startWaterHydrationEngine() {
    if (waterTimerIntervalId) clearInterval(waterTimerIntervalId);
    
    waterTimerIntervalId = setInterval(() => {
        waterCountdownSeconds--;
        if (waterCountdownSeconds <= 0) {
            // Trigger animation visual cue change
            document.getElementById('water-animation-emoji').innerText = "🚰🥤";
            document.getElementById('water-countdown-label').innerText = "Time to Drink! 💧";
            playGameSound(587.33, 'sine', 0.2); // Soft alert ring
        } else {
            let mins = String(Math.floor(waterCountdownSeconds / 60)).padStart(2, '0');
            let secs = String(waterCountdownSeconds % 60).padStart(2, '0');
            document.getElementById('water-countdown-label').innerText = `Next Drink In: ${mins}:${secs}`;
        }
    }, 1000);
}

function logWaterSip() {
    waterCountdownSeconds = 30 * 60; // Reset to 30 minutes
    document.getElementById('water-animation-emoji').innerText = "🥛😋";
    setTimeout(() => { document.getElementById('water-animation-emoji').innerText = "🥛"; }, 3000);
    alert("Excellent! Hydration tracked. Next reminder set for 30 minutes! 💧🎉");
}

// ==========================================================================
// 3. MOOD CONTROLLER INTERFACE 
// ==========================================================================
function openMoodTracker() { document.getElementById('mood-modal').classList.remove('hidden'); }
function closeMoodTracker() { document.getElementById('mood-modal').classList.add('hidden'); }

function logMood(moodLabel, emoji) {
    document.getElementById('current-mood-text').innerHTML = `Today's Entry: <span style="font-size:1.3rem;">${emoji}</span> <strong>${moodLabel}</strong> <br><span style='font-size:0.75rem; color:#64748b;'>Logged just now</span>`;
    triggerSystemVibration('short');
}

// ==========================================================================
// 4. TO-DO MANAGER & CUSTOM CALENDAR CORE AGGREGATOR
// ==========================================================================
let todoItemsArray = [
    { id: 1, text: "Morning health walk stretch", context: "upcoming", completed: false },
    { id: 2, text: "Checked yesterday's vitals card", context: "past", completed: true }
];

let calendarCustomEvents = {};

function openScheduleCompanion() {
    document.getElementById('schedule-modal').classList.remove('hidden');
    renderTodoMatrix();
    generateCalendarGrid();
}
function closeScheduleCompanion() { document.getElementById('schedule-modal').classList.add('hidden'); }

function renderTodoMatrix() {
    const bucket = document.getElementById('todo-list-render-bucket');
    bucket.innerHTML = "";
    
    todoItemsArray.forEach(item => {
        // Color variables dynamically chosen based on task state context
        let cardBg = item.completed ? "#ecfdf5" : (item.context === "upcoming" ? "#fffbeb" : "#f1f5f9");
        let borderStroke = item.completed ? "#10b981" : (item.context === "upcoming" ? "#f59e0b" : "#94a3b8");
        let checkState = item.completed ? "checked" : "";
        let textDecor = item.completed ? "line-through; color:#94a3b8;" : "none";

        bucket.innerHTML += `
            <div style="background:${cardBg}; border:1px solid ${borderStroke}; padding:10px; border-radius:10px; display:flex; align-items:center; justify-content:space-between;">
                <div style="display:flex; align-items:center; gap:10px; width:80%;">
                    <input type="checkbox" ${checkState} onchange="toggleTodoStatus(${item.id})" style="width:18px; height:18px; cursor:pointer;">
                    <span style="font-size:0.85rem; font-weight:600; text-decoration:${textDecor}">${item.text}</span>
                </div>
                <span style="font-size:0.7rem; padding:2px 6px; border-radius:6px; font-weight:bold; background:white; color:${borderStroke}; border:1px solid ${borderStroke};">
                    ${item.completed ? "COMPLETED 🟢" : (item.context === 'upcoming' ? "UPCOMING 🟡" : "PAST RECORD")}
                </span>
            </div>`;
    });
}

function addNewTodoItem() {
    const txt = document.getElementById('todo-input-text').value.trim();
    const context = document.getElementById('todo-time-context').value;
    if(!txt) return;

    todoItemsArray.push({
        id: Date.now(),
        text: txt,
        context: context,
        completed: false
    });
    document.getElementById('todo-input-text').value = "";
    renderTodoMatrix();
}

function toggleTodoStatus(id) {
    todoItemsArray = todoItemsArray.map(item => {
        if(item.id === id) {
            item.completed = !item.completed;
            if(item.completed) playGameSound(523.25, 'sine', 0.1); // Ding feedback
        }
        return item;
    });
    renderTodoMatrix();
}

function generateCalendarGrid() {
    const wrapper = document.getElementById('calendar-grid-wrapper');
    // Keep baseline columns header nodes intact
    wrapper.innerHTML = `<div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>`;
    
    // Generate standard rolling days grid matrix frame
    for(let d=1; d<=28; d++) {
        const dayBox = document.createElement('div');
        dayBox.style.padding = "10px 4px";
        dayBox.style.background = "white";
        dayBox.style.borderRadius = "6px";
        dayBox.style.cursor = "pointer";
        dayBox.style.border = "1px solid #e2e8f0";
        dayBox.style.position = "relative";
        
        let savedText = calendarCustomEvents[d] || "";
        
        dayBox.innerHTML = `<div>${d}</div>`;
        if(savedText) {
            dayBox.style.background = "#dbeafe";
            dayBox.style.borderColor = "#2563eb";
            dayBox.innerHTML += `<div style="font-size:0.55rem; color:#1e40af; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; margin-top:2px;">📌 ${savedText}</div>`;
        }

        dayBox.onclick = () => {
            let note = prompt(`What special event is happening on Day ${d}? (e.g., My Exam, Granddaughter Birthday)`, savedText);
            if(note !== null) {
                calendarCustomEvents[d] = note.trim();
                generateCalendarGrid();
            }
        };
        wrapper.appendChild(dayBox);
    }
}

// ==========================================================================
// 5. BOOTSTRAP INITIALIZATION ON WINDOW LAUNCH
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
    initializeDailyMotivation();
    startWaterHydrationEngine();
});

// ==========================================
// 6. FLOATING AI CONTEXT ACTIONS
// ==========================================
function toggleAiChat() {
    document.getElementById('ai-chat-box').classList.toggle('hidden');
}

// ==========================================
// 7. MEDICINE MANAGER TRACKER PIPELINE
// ==========================================
let medicineSchedule = [
    { id: 1, name: "Paracetamol", type: "💊 Pill", dose: "500mg", frequency: "Twice a day", time: "12:05", taken: false }
];
let alarmIntervalId = null;
let currentActiveAlarmMed = null;

function openMedicineManager() {
    document.getElementById('medicine-modal').classList.remove('hidden');
    renderMedicineList();
}
function closeMedicineManager() { document.getElementById('medicine-modal').classList.add('hidden'); }

function renderMedicineList() {
    const container = document.getElementById('active-med-list');
    if (!container) return;
    if (medicineSchedule.length === 0) {
        container.innerHTML = "<p style='text-align:center; color:#94a3b8; padding:10px; font-size:0.85rem;'>No active alarms scheduled.</p>";
        return;
    }
    container.innerHTML = "";
    medicineSchedule.forEach(med => {
        container.innerHTML += `
            <div class="med-schedule-item">
                <div class="med-item-details">
                    <h5 style="font-weight:bold; font-size:0.9rem;">${med.name} (${med.type})</h5>
                    <p style="font-size:0.75rem; color:#64748b;">${med.dose} • ${med.frequency}</p>
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                    <span class="med-item-time">⏰ ${med.time}</span>
                    <button class="delete-med-btn" onclick="deleteMedicine(${med.id})">🗑️</button>
                </div>
            </div>`;
    });
}

function addNewMedicine() {
    const name = document.getElementById('med-name').value.trim();
    const type = document.getElementById('med-type').value;
    const dose = document.getElementById('med-dose').value.trim();
    const frequency = document.getElementById('med-frequency').value;
    const time = document.getElementById('med-alarm-time').value;

    if (!name || !dose || !time) {
        alert("Please fill out all fields!");
        return;
    }
    medicineSchedule.push({ id: Date.now(), name, type, dose, frequency, time, taken: false });
    document.getElementById('med-name').value = "";
    document.getElementById('med-dose').value = "";
    document.getElementById('med-alarm-time').value = "";
    renderMedicineList();
}

function deleteMedicine(id) {
    medicineSchedule = medicineSchedule.filter(med => med.id !== id);
    renderMedicineList();
    triggerSystemVibration('short');
}

// ==========================================
// 8. RELAXATION CENTER CONTROLLER
// ==========================================
let breathIntervalId = null;
let breathingActive = false;
let ambientAudioCtx = null;
let ambientWhiteNoiseNode = null;
let ambientSoundPlaying = false;

function openRelaxationCenter() { document.getElementById('relaxation-modal').classList.remove('hidden'); }
function closeRelaxationCenter() {
    document.getElementById('relaxation-modal').classList.add('hidden');
    if (breathingActive) toggleBreathingGuide();
    if (ambientSoundPlaying) toggleRelaxationSound();
}

function toggleBreathingGuide() {
    const bubble = document.getElementById('breathing-bubble');
    const label = document.getElementById('breath-text');
    const btn = document.getElementById('breath-btn');
    breathingActive = !breathingActive;

    if (breathingActive) {
        btn.innerText = "Stop Exercise"; btn.style.background = "#ef4444";
        let cycle = 0;
        function step() {
            if (!breathingActive) return;
            if (cycle % 2 === 0) {
                bubble.classList.add('inhale'); label.innerText = "Inhale Slowly... 🌬️";
            } else {
                bubble.classList.remove('inhale'); label.innerText = "Exhale Slowly... 🍃";
            }
            cycle++;
        }
        step(); breathIntervalId = setInterval(step, 4000);
    } else {
        clearInterval(breathIntervalId); bubble.classList.remove('inhale');
        label.innerText = "Ready when you are!"; btn.innerText = "Start Breathing Exercise"; btn.style.background = "#2563eb";
    }
}

function toggleRelaxationSound() {
    const btn = document.getElementById('relax-sound-btn');
    ambientSoundPlaying = !ambientSoundPlaying;
    if (ambientSoundPlaying) {
        btn.innerText = "Mute Sound"; startNatureAudioStream();
    } else {
        btn.innerText = "Play Ambient Sound"; stopNatureAudioStream();
    }
}

function startNatureAudioStream() {
    ambientAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const bufferSize = 2 * ambientAudioCtx.sampleRate;
    const noiseBuffer = ambientAudioCtx.createBuffer(1, bufferSize, ambientAudioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) { output[i] = Math.random() * 2 - 1; }

    ambientWhiteNoiseNode = ambientAudioCtx.createBufferSource();
    ambientWhiteNoiseNode.buffer = noiseBuffer; ambientWhiteNoiseNode.loop = true;

    const filterNode = ambientAudioCtx.createBiquadFilter();
    const soundType = document.getElementById('relax-sound-select').value;
    filterNode.type = (soundType === 'waves') ? 'bandpass' : 'lowpass';
    filterNode.frequency.setValueAtTime(soundType === 'rain' ? 400 : (soundType === 'waves' ? 300 : 150), ambientAudioCtx.currentTime);

    const gainNode = ambientAudioCtx.createGain(); gainNode.gain.setValueAtTime(0.12, ambientAudioCtx.currentTime);
    ambientWhiteNoiseNode.connect(filterNode); filterNode.connect(gainNode); gainNode.connect(ambientAudioCtx.destination);
    ambientWhiteNoiseNode.start();
}
function stopNatureAudioStream() {
    if (ambientWhiteNoiseNode) { try { ambientWhiteNoiseNode.stop(); } catch(e){} }
    if (ambientAudioCtx) { ambientAudioCtx.close(); }
}
function updateRelaxationSound() { if (ambientSoundPlaying) { stopNatureAudioStream(); startNatureAudioStream(); } }

// ==========================================
// 9. EXERCISE TRACKER CORE ACTIONS
// ==========================================
let workoutTimerId = null;
let workoutSecondsLeft = 120;
let workoutActive = false;

function openExerciseTracker() { document.getElementById('exercise-modal').classList.remove('hidden'); }
function closeExerciseTracker() { 
    document.getElementById('exercise-modal').classList.add('hidden'); 
    if(workoutActive) toggleWorkoutTimer();
}

function addSteps() {
    const countEl = document.getElementById('step-count');
    let current = parseInt(countEl.innerText.replace(',', ''));
    current += 500;
    countEl.innerText = current.toLocaleString();
    triggerSystemVibration('short');
}

function toggleWorkoutTimer() {
    const btn = document.getElementById('workout-btn');
    const label = document.getElementById('workout-timer-label');
    workoutActive = !workoutActive;

    if (workoutActive) {
        btn.innerText = "Pause"; btn.style.background = "#ef4444";
        workoutTimerId = setInterval(() => {
            workoutSecondsLeft--;
            let mins = String(Math.floor(workoutSecondsLeft / 60)).padStart(2, '0');
            let secs = String(workoutSecondsLeft % 60).padStart(2, '0');
            label.innerText = `Time Remaining: ${mins}:${secs}`;

            if (workoutSecondsLeft <= 0) {
                clearInterval(workoutTimerId);
                playGameSound(523.25, 'sine', 0.5);
                alert("Great job! Quick stretching exercise completed! 🏃‍♂️🎉");
                workoutSecondsLeft = 120;
                toggleWorkoutTimer();
            }
        }, 1000);
    } else {
        clearInterval(workoutTimerId);
        btn.innerText = "Start Stretch"; btn.style.background = "#2563eb";
    }
}

// ==========================================
// 10. FIVE LEVEL CONTENT ARC GAME ENGINE (50 LEVELS TOTAL)
// ==========================================
let currentGameKey = '';
let currentGameLevel = 1;
let gameBalloonTimer = null;
let reflexSpawnTimer = null;

function openGamesZone() {
    document.getElementById('games-modal').classList.remove('hidden');
    exitToGamesMenu();
}
function closeGamesZone() {
    document.getElementById('games-modal').classList.add('hidden');
    clearGameTimers();
}
function exitToGamesMenu() {
    clearGameTimers();
    document.getElementById('games-menu-list').classList.remove('hidden');
    document.getElementById('active-game-viewport').classList.add('hidden');
}

function clearGameTimers() {
    if (gameBalloonTimer) clearInterval(gameBalloonTimer);
    if (reflexSpawnTimer) clearTimeout(reflexSpawnTimer);
    const stage = document.getElementById('game-sandbox-stage');
    if(stage) stage.innerHTML = "";
}

function updateLevelBadge() {
    document.getElementById('game-level-indicator').innerText = `Level ${currentGameLevel} / 50`;
}

function advanceGameLevel(scoreText, actionCallback) {
    playGameSound(587.33, 'triangle', 0.3);
    if (currentGameLevel < 50) {
        currentGameLevel++;
        updateLevelBadge();
        actionCallback();
    } else {
        alert("Incredible! You have conquered all 50 levels of this game! 🏆");
        exitToGamesMenu();
    }
}

function launchGame(gameKey) {
    currentGameKey = gameKey;
    currentGameLevel = 1;
    document.getElementById('games-menu-list').classList.add('hidden');
    document.getElementById('active-game-viewport').classList.remove('hidden');
    updateLevelBadge();
    runGameBootstrap();
}

function runGameBootstrap() {
    clearGameTimers();
    const title = document.getElementById('active-game-title');
    const scoreCounter = document.getElementById('active-game-score');
    const sandbox = document.getElementById('game-sandbox-stage');

    if (currentGameKey === 'memory') {
        title.innerText = "Memory Card Match";
        scoreCounter.innerText = "Find matching cards to level up.";
        initGameMemory(sandbox, scoreCounter);
    } else if (currentGameKey === 'breathing') {
        title.innerText = "Balloon Popper";
        scoreCounter.innerText = "Pop the target balloon!";
        initGameBalloons(sandbox, scoreCounter);
    } else if (currentGameKey === 'focus') {
        title.innerText = "Math Focus Sharpener";
        scoreCounter.innerText = "Solve the equation card.";
        initGameMath(sandbox, scoreCounter);
    } else if (currentGameKey === 'reflex') {
        title.innerText = "Reaction Clicker";
        scoreCounter.innerText = "Click only when button turns GREEN!";
        initGameReflex(sandbox, scoreCounter);
    } else if (currentGameKey === 'wordle') {
        title.innerText = "Wellness Word Guesser";
        scoreCounter.innerText = "Guess the healthy keyword.";
        initGameWordle(sandbox, scoreCounter);
    }
}

function initGameMemory(sandbox, scoreCounter) {
    let pairsCount = (currentGameLevel % 2 === 0) ? 4 : 2; 
    let baseEmojis = ['🍎', '💊', '💧', '🧘‍♂️', '🏃‍♂️', '🥦', '❤️', '🥑'];
    let selection = baseEmojis.slice(0, pairsCount);
    let pool = [...selection, ...selection].sort(() => Math.random() - 0.5);

    sandbox.innerHTML = `<div class="memory-game-grid" id="mem-grid"></div>`;
    const grid = document.getElementById('mem-grid');
    grid.style.gridTemplateColumns = `repeat(${pairsCount}, 1fr)`;

    let opened = [];
    let complete = 0;

    pool.forEach((emoji) => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.innerText = "?";
        card.onclick = () => {
            if (card.classList.contains('flipped') || opened.length >= 2) return;
            card.classList.add('flipped');
            card.innerText = emoji;
            opened.push(card);

            if (opened.length === 2) {
                if (opened[0].innerText === opened[1].innerText) {
                    opened[0].classList.add('matched');
                    opened[1].classList.add('matched');
                    opened = [];
                    complete++;
                    if (complete === pairsCount) {
                        setTimeout(() => advanceGameLevel(scoreCounter, runGameBootstrap), 600);
                    }
                } else {
                    setTimeout(() => {
                        opened[0].classList.remove('flipped'); opened[0].innerText = "?";
                        opened[1].classList.remove('flipped'); opened[1].innerText = "?";
                        opened = [];
                    }, 800);
                }
            }
        };
        grid.appendChild(card);
    });
}

function initGameBalloons(sandbox, scoreCounter) {
    sandbox.innerHTML = `<div class="balloon-stage" id="b-stage"></div>`;
    const stage = document.getElementById('b-stage');
    let speed = Math.max(1000 - (currentGameLevel * 15), 250);

    function spawn() {
        if (currentGameKey !== 'breathing') return;
        stage.innerHTML = "";
        const b = document.createElement('div');
        b.classList.add('game-balloon');
        b.innerText = "🎈";
        b.style.left = Math.floor(Math.random() * (stage.clientWidth - 50)) + "px";
        b.onclick = () => {
            clearInterval(gameBalloonTimer);
            advanceGameLevel(scoreCounter, runGameBootstrap);
        };
        stage.appendChild(b);
    }
    spawn();
    gameBalloonTimer = setInterval(spawn, speed);
}

function initGameMath(sandbox, scoreCounter) {
    let num1 = Math.floor(Math.random() * (5 + currentGameLevel)) + 1;
    let num2 = Math.floor(Math.random() * (5 + currentGameLevel)) + 1;
    let sol = num1 + num2;

    sandbox.innerHTML = `
        <div class="math-card">
            <div class="math-question">${num1} + ${num2}</div>
            <input type="text" class="math-input" id="m-ans" autofocus><br>
            <button class="play-small-btn" id="m-btn">Submit</button>
        </div>`;

    const input = document.getElementById('m-ans');
    document.getElementById('m-btn').onclick = () => {
        if (parseInt(input.value) === sol) {
            advanceGameLevel(scoreCounter, runGameBootstrap);
        } else {
            playGameSound(220, 'sawtooth', 0.2);
            input.value = "";
            alert("Try again!");
        }
    };
}

function initGameReflex(sandbox, scoreCounter) {
    sandbox.innerHTML = `<button class="reflex-target-btn" id="r-target">Wait...</button>`;
    const btn = document.getElementById('r-target');
    let active = false;
    let delay = Math.random() * 2000 + 1000;

    reflexSpawnTimer = setTimeout(() => {
        if (currentGameKey !== 'reflex') return;
        active = true;
        btn.classList.add('active-green');
        btn.innerText = "TAP!";
    }, delay);

    btn.onclick = () => {
        if (active) {
            advanceGameLevel(scoreCounter, runGameBootstrap);
        } else {
            clearTimeout(reflexSpawnTimer);
            alert("Too early! Resetting level.");
            runGameBootstrap();
        }
    };
}

function initGameWordle(sandbox, scoreCounter) {
    let vocabulary = ['HEAL', 'MIND', 'CALM', 'WALK', 'FOOD', 'CARE', 'REST', 'BODY'];
    let targetWord = vocabulary[Math.floor(Math.random() * vocabulary.length)];
    
    sandbox.innerHTML = `
        <div class="wordle-box-container">
            <div class="wordle-clue">Clue: Healthy living context word state token.</div>
            <div class="wordle-row">
                <div class="wordle-letter" id="w0">?</div><div class="wordle-letter" id="w1">?</div>
                <div class="wordle-letter" id="w2">?</div><div class="wordle-letter" id="w3">?</div>
            </div>
            <input type="text" maxlength="4" class="wordle-input-field" id="w-input" placeholder="TYPE">
            <button class="play-small-btn" id="w-btn">Guess</button>
        </div>`;

    const input = document.getElementById('w-input');
    document.getElementById('w-btn').onclick = () => {
        let guess = input.value.toUpperCase();
        if (guess.length !== 4) return;

        for (let i = 0; i < 4; i++) {
            let box = document.getElementById(`w${i}`);
            if (guess[i] === targetWord[i]) {
                box.innerText = guess[i]; box.style.background = "#bbf7d0";
            }
        }

        if (guess === targetWord) {
            setTimeout(() => advanceGameLevel(scoreCounter, runGameBootstrap), 800);
        } else {
            input.value = "";
        }
    };
}

// ==========================================
// 11. MASTER BACKGROUND SYSTEM CLOCK
// ==========================================
setInterval(() => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    medicineSchedule.forEach(med => {
        if (med.time === timeStr && !med.taken) triggerActiveAlarm(med);
    });
}, 1000);

function triggerActiveAlarm(med) {
    const modal = document.getElementById('alarm-alert-modal');
    if (modal && !modal.classList.contains('hidden')) return;

    currentActiveAlarmMed = med;
    document.getElementById('alarm-med-name').innerText = `${med.name} (${med.type})`;
    document.getElementById('alarm-med-details').innerText = `Dosage: ${med.dose} | Frequency: ${med.frequency}`;
    document.getElementById('alarm-med-time').innerText = `Scheduled Time: ${med.time}`;
    modal.classList.remove('hidden');

    loopAlarmSensors();
    alarmIntervalId = setInterval(loopAlarmSensors, 1500);
}

function loopAlarmSensors() {
    playGameSound(440, 'triangle', 0.3);
    if (document.getElementById('settings-vib')?.checked) triggerSystemVibration('pulse');
}

function dismissAlarm() {
    clearInterval(alarmIntervalId);
    document.getElementById('alarm-alert-modal').classList.add('hidden');
    if (currentActiveAlarmMed) currentActiveAlarmMed.taken = true;
}

function snoozeAlarm() {
    clearInterval(alarmIntervalId);
    document.getElementById('alarm-alert-modal').classList.add('hidden');
    if (currentActiveAlarmMed) {
        currentActiveAlarmMed.taken = true;
        const copyMed = { ...currentActiveAlarmMed, taken: false };
        setTimeout(() => { triggerActiveAlarm(copyMed); }, 5 * 60 * 1000);
    }
}

// ==========================================
// 12. SOUNDS ENGINE (EXCLUSIVELY GAMES/ALARMS)
// ==========================================
function playGameSound(freq, oscillatorType, durationValue) {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode); gainNode.connect(audioCtx.destination);
        osc.type = oscillatorType; 
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime); 
        gainNode.gain.setValueAtTime(durationValue, audioCtx.currentTime); 
        osc.start(); 
        osc.stop(audioCtx.currentTime + 0.25);
    } catch(err){}
}

function triggerSystemVibration(pattern) {
    if ("vibrate" in navigator) {
        if (pattern === 'pulse') navigator.vibrate([150, 100, 150]);
        else navigator.vibrate(80);
    }
}

// ==========================================
// 13. APP NAVIGATION SYSTEM
// ==========================================
function toggleNotifications(event) {
    event.stopPropagation();
    document.getElementById('notification-dropdown').classList.toggle('hidden');
}
function clearNotifications() {
    if (document.getElementById('notif-badge')) document.getElementById('notif-badge').style.display = 'none';
    document.getElementById('notification-dropdown').innerHTML = "<div class='dropdown-item' style='text-align:center;'>No notifications</div>";
}
function toggleSettings() { document.getElementById('settings-modal').classList.toggle('hidden'); }

function applyDarkMode() {
    if (document.getElementById('dark-mode-toggle').checked) document.body.classList.add('dark-theme');
    else document.body.classList.remove('dark-theme');
}

window.onclick = function(event) {
    const dropdown = document.getElementById('notification-dropdown');
    if (dropdown && !dropdown.classList.contains('hidden')) dropdown.classList.add('hidden');
}
