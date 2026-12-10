
// ===================================
// DIGITAL CLOCK
// ===================================

function updateClock() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById('clock').textContent =
        `${hours}:${minutes}:${seconds}`;

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    document.getElementById('date').textContent =
        now.toLocaleDateString('en-US', options);
}

// Update clock every second
updateClock();
setInterval(updateClock, 1000);


// ===================================
// COUNTDOWN TIMER
// ===================================

const targetDateInput = document.getElementById('targetDate');
const startBtn = document.getElementById('startBtn');
const message = document.getElementById('message');

let countdownInterval = null;

// Set default target date to next New Year
function setDefaultDate() {
    const now = new Date();
    const nextYear = now.getFullYear() + 1;

    const newYear = new Date(nextYear, 0, 1, 0, 0);

    const localDate = new Date(
        newYear.getTime() - newYear.getTimezoneOffset() * 60000
    );

    targetDateInput.value = localDate.toISOString().slice(0, 16);
}

function updateCountdown(targetTime) {
    const now = new Date().getTime();
    const difference = targetTime - now;

    if (difference <= 0) {
        clearInterval(countdownInterval);
        countdownInterval = null;

        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';

        message.textContent = "🎉 The countdown is complete!";
        startBtn.textContent = 'Start Countdown';

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById('days').textContent =
        String(days).padStart(2, '0');

    document.getElementById('hours').textContent =
        String(hours).padStart(2, '0');

    document.getElementById('minutes').textContent =
        String(minutes).padStart(2, '0');

    document.getElementById('seconds').textContent =
        String(seconds).padStart(2, '0');
}


// Start countdown button
startBtn.addEventListener('click', function () {
    const selectedDate = targetDateInput.value;

    if (!selectedDate) {
        message.textContent = 'Please select a date and time!';
        return;
    }

    const targetTime = new Date(selectedDate).getTime();

    if (Number.isNaN(targetTime) || targetTime <= Date.now()) {
        message.textContent = 'Please select a future date and time!';
        return;
    }

    // Clear previous countdown
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }

    message.textContent = 'Countdown is running...';
    startBtn.textContent = 'Restart Countdown';

    updateCountdown(targetTime);

    countdownInterval = setInterval(function () {
        updateCountdown(targetTime);
    }, 1000);
});


// Initialize default countdown date
setDefaultDate();
