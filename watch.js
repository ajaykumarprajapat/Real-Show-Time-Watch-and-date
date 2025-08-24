// Clock colors for background change
const clockColors = [
            'radial-gradient(circle, #2c3e50, #1a252f)',
            'radial-gradient(circle, #8e44ad, #2c3e50)',
            'radial-gradient(circle, #2980b9, #1a252f)',
            'radial-gradient(circle, #27ae60, #1a252f)',
            'radial-gradient(circle, #e67e22, #1a252f)',
            'radial-gradient(circle, #e74c3c, #1a252f)'
        ];
        let currentColorIndex = 0;
        
        // Variable to track if time is manually set
        let isManualTime = false;
        let manualTime = null;
        let manualDate = null;
        
        // Get clock element
        const clock = document.getElementById('clock');
        
        // Add click event to change background
        clock.addEventListener('click', function() {
            currentColorIndex = (currentColorIndex + 1) % clockColors.length;
            this.style.background = clockColors[currentColorIndex];
        });
        
        // Get modal elements
        const setTimeBtn = document.getElementById('set-time-btn');
        const timeModal = document.getElementById('time-modal');
        const timeInput = document.getElementById('time-input');
        const dateInput = document.getElementById('date-input');
        const saveTimeBtn = document.getElementById('save-time');
        const cancelTimeBtn = document.getElementById('cancel-time');
        const resetTimeBtn = document.getElementById('reset-time');
        
        // Open modal when set time button is clicked
        setTimeBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering clock click event
            timeModal.style.display = 'block';
            
            // Set current time and date in the inputs
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            timeInput.value = `${hours}:${minutes}`;
            
            const year = now.getFullYear();
            const month = (now.getMonth() + 1).toString().padStart(2, '0');
            const day = now.getDate().toString().padStart(2, '0');
            dateInput.value = `${year}-${month}-${day}`;
        });
        
        // Close modal when cancel is clicked
        cancelTimeBtn.addEventListener('click', function() {
            timeModal.style.display = 'none';
        });
        
        // Save time when save is clicked
        saveTimeBtn.addEventListener('click', function() {
            const timeValue = timeInput.value;
            const dateValue = dateInput.value;
            
            if (timeValue && dateValue) {
                // Parse time
                const [hours, minutes] = timeValue.split(':').map(Number);
                
                // Parse date
                const [year, month, day] = dateValue.split('-').map(Number);
                
                // Create a new date with the set time and date
                const newDateTime = new Date();
                newDateTime.setFullYear(year);
                newDateTime.setMonth(month - 1); // Months are 0-indexed
                newDateTime.setDate(day);
                newDateTime.setHours(hours);
                newDateTime.setMinutes(minutes);
                newDateTime.setSeconds(0);
                
                // Store the manually set time and date
                manualTime = new Date(newDateTime);
                manualDate = new Date(newDateTime);
                isManualTime = true;
                
                // Update the clock with the new time
                updateClockWithTime(manualTime);
                updateDate(manualDate);
            }
            timeModal.style.display = 'none';
        });
        
        // Reset to current time
        resetTimeBtn.addEventListener('click', function() {
            isManualTime = false;
            manualTime = null;
            manualDate = null;
            timeModal.style.display = 'none';
            updateClock();
        });
        
        function updateClock() {
            if (!isManualTime) {
                // Get current time in IST (UTC+5:30)
                const now = new Date();
                
                // Convert UTC to IST (UTC+5:30)
                const istTime = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
                
                updateClockWithTime(istTime);
                updateDate(istTime);
            } else {
                // If manual time is set, increment the time every second
                if (manualTime) {
                    manualTime.setSeconds(manualTime.getSeconds() + 1);
                    updateClockWithTime(manualTime);
                    
                    // Update date if it has changed
                    if (manualDate) {
                        const currentDate = new Date(manualTime);
                        if (currentDate.getDate() !== manualDate.getDate() || 
                            currentDate.getMonth() !== manualDate.getMonth() || 
                            currentDate.getFullYear() !== manualDate.getFullYear()) {
                            manualDate = new Date(currentDate);
                            updateDate(manualDate);
                        }
                    }
                }
            }
        }
        
        function updateClockWithTime(time) {
            // Get hours, minutes, and seconds
            const hours = time.getHours();
            const minutes = time.getMinutes();
            const seconds = time.getSeconds();
            
            // Calculate rotation angles for the hands
            const hourDeg = (hours % 12) * 30 + minutes * 0.5; // 30 degrees per hour, 0.5 per minute
            const minuteDeg = minutes * 6 + seconds * 0.1; // 6 degrees per minute, 0.1 per second
            const secondDeg = seconds * 6; // 6 degrees per second
            
            // Apply rotations to the hands
            document.getElementById('hour-hand').style.transform = `rotate(${hourDeg}deg)`;
            document.getElementById('minute-hand').style.transform = `rotate(${minuteDeg}deg)`;
            document.getElementById('second-hand').style.transform = `rotate(${secondDeg}deg)`;
        }
        
        function updateDate(date) {
            const day = date.getDate().toString().padStart(2, '0');
            const month = (date.getMonth() + 1).toString().padStart(2, '0');
            const year = date.getFullYear();
            
            // Update date display
            document.getElementById('date-display').textContent = `${day}/${month}/${year}`;
        }
        
        // Update the clock immediately and then every second
        updateClock();
        setInterval(updateClock, 1000);
  