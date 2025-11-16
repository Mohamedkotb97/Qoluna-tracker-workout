// Home page JavaScript
let selectedWorkout = null;
let targetValue = null;

document.addEventListener('DOMContentLoaded', function() {
    const workoutCards = document.querySelectorAll('.workout-card');
    const startBtn = document.getElementById('startBtn');
    const targetContainer = document.getElementById('targetContainer');
    const targetInput = document.getElementById('targetInput');
    const targetUnit = document.getElementById('targetUnit');

    // Workout card selection
    workoutCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove previous selection
            workoutCards.forEach(c => c.classList.remove('selected'));
            
            // Select current card
            this.classList.add('selected');
            selectedWorkout = this.dataset.workout;
            
            // Show target input
            targetContainer.style.display = 'flex';
            
            // Update unit based on workout type
            if (selectedWorkout === 'plank') {
                targetUnit.textContent = 'seconds';
                targetInput.placeholder = 'Enter target seconds...';
            } else {
                targetUnit.textContent = 'reps';
                targetInput.placeholder = 'Enter target reps...';
            }
            
            // Enable start button if target is entered
            if (targetInput.value) {
                startBtn.disabled = false;
            }
        });
    });

    // Target input handler
    targetInput.addEventListener('input', function() {
        targetValue = this.value;
        if (selectedWorkout && targetValue && parseInt(targetValue) > 0) {
            startBtn.disabled = false;
        } else {
            startBtn.disabled = true;
        }
    });

    // Start button handler
    startBtn.addEventListener('click', function() {
        if (selectedWorkout && targetValue && parseInt(targetValue) > 0) {
            // Store target in sessionStorage
            sessionStorage.setItem('targetValue', targetValue);
            sessionStorage.setItem('workoutType', selectedWorkout);
            sessionStorage.setItem('fromHomePage', 'true'); // Flag to indicate navigation from home
            
            // Navigate to workout page
            window.location.href = `/workout/${selectedWorkout}`;
        }
    });
});

