const display = document.getElementById('display');
        const startBtn = document.getElementById('startBtn');
        const pauseBtn = document.getElementById('pauseBtn');
        const resetBtn = document.getElementById('resetBtn');
        const minInput = document.getElementById('minutes');
        const secInput = document.getElementById('seconds');

        let interval = null;
        let totalSeconds = 0;
        let isRunning = false;
        let initialSeconds = 0;

        // Function to update the display
        function updateDisplay(seconds) {
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            const formattedMinutes = String(minutes).padStart(2, '0');
            const formattedSeconds = String(remainingSeconds).padStart(2, '0');
            display.textContent = `${formattedMinutes}:${formattedSeconds}`;
        }

        // Initialize the timer from inputs on load and input change
        function setInitialTime() {
            let minutes = parseInt(minInput.value) || 0;
            let seconds = parseInt(secInput.value) || 0;
            // Cap seconds at 59
            if (seconds > 59) {
                minutes += Math.floor(seconds / 60);
                seconds %= 60;
                secInput.value = seconds;
                minInput.value = minutes;
            }
            totalSeconds = (minutes * 60) + seconds;
            initialSeconds = totalSeconds;
            updateDisplay(totalSeconds);
            // Update button states
            startBtn.disabled = totalSeconds <= 0;
            pauseBtn.disabled = true;
            resetBtn.disabled = totalSeconds <= 0;
        }

        // Countdown logic
        function startCountdown() {
            if (isRunning || totalSeconds <= 0) return;

            isRunning = true;
            startBtn.disabled = true;
            pauseBtn.disabled = false;
            resetBtn.disabled = false;
            minInput.disabled = true;
            secInput.disabled = true;

            interval = setInterval(() => {
                totalSeconds--;
                updateDisplay(totalSeconds);

                if (totalSeconds <= 0) {
                    clearInterval(interval);
                    isRunning = false;
                    display.textContent = "00:00";
                    startBtn.disabled = true;
                    pauseBtn.disabled = true;
                    minInput.disabled = false;
                    secInput.disabled = false;
                    alert("Time's up!"); // Notification when countdown finishes
                }
            }, 1000); // Update every 1 second (1000ms)
        }

        // Pause logic
        function pauseCountdown() {
            if (!isRunning) return;

            clearInterval(interval);
            isRunning = false;
            startBtn.textContent = 'Resume';
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            minInput.disabled = false;
            secInput.disabled = false;
        }

        // Reset logic
        function resetCountdown() {
            clearInterval(interval);
            isRunning = false;
            
            // Re-read initial time from inputs
            setInitialTime();

            startBtn.textContent = 'Start';
            startBtn.disabled = totalSeconds <= 0;
            pauseBtn.disabled = true;
            resetBtn.disabled = totalSeconds <= 0;
            minInput.disabled = false;
            secInput.disabled = false;
        }

        // Event Listeners
        startBtn.addEventListener('click', startCountdown);
        pauseBtn.addEventListener('click', pauseCountdown);
        resetBtn.addEventListener('click', resetCountdown);
        minInput.addEventListener('input', setInitialTime);
        secInput.addEventListener('input', setInitialTime);

        // Initial setup
        setInitialTime();