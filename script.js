let currentScreen = 0;
        const totalScreens = 10;
        const responses = {};

        const backgroundImages = [
            'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200&q=80',
            'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
            'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&q=80',
            'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=1200&q=80',
            'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200&q=80',
            'https://images.unsplash.com/photo-1623874514711-0f321325f318?w=1200&q=80',
            'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80',
            'https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?w=1200&q=80',
            'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=1200&q=80',
            'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1200&q=80'
        ];

        // Prevent any external navigation
        window.onbeforeunload = function (e) {
            if (currentScreen > 0 && currentScreen < totalScreens) {
                e.preventDefault();
                return 'Are you sure you want to leave? Your application progress will be lost.';
            }
        };

        function updateFlag() {
            const select = document.getElementById('countryCode');
            const selectedOption = select.options[select.selectedIndex];
            const countryCode = selectedOption.getAttribute('data-country');
            const flagImg = document.getElementById('selectedFlag');

            if (countryCode) {
                flagImg.src = `https://flagcdn.com/w40/${countryCode}.png`;
                flagImg.alt = `${countryCode} flag`;
            }
        }

        function updateProgress() {
            const progress = (currentScreen / totalScreens) * 100;
            document.getElementById('progressFill').style.width = progress + '%';
            document.getElementById('progressText').textContent = Math.round(progress) + '%';
        }

        function changeBackground(screenNum) {
            const contentWrapper = document.getElementById('contentWrapper');
            contentWrapper.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.85)), url('${backgroundImages[screenNum] || backgroundImages[0]}')`;
        }

        function showScreen(screenNum) {
            // Hide all screens
            document.querySelectorAll('.screen').forEach(screen => {
                screen.classList.remove('active');
            });

            // Show current screen with animation
            const currentScreenEl = document.getElementById(`screen-${screenNum}`);
            setTimeout(() => {
                currentScreenEl.classList.add('active');
            }, 50);

            currentScreen = screenNum;
            changeBackground(screenNum);
            updateProgress();

            const backBtn = document.getElementById('backBtn');
            const nextBtn = document.getElementById('nextBtn');
            const headerBack = document.getElementById('headerBack');

            if (screenNum === 0) {
                backBtn.style.display = 'none';
                headerBack.style.opacity = '0.3';
                headerBack.style.cursor = 'not-allowed';
                nextBtn.textContent = 'APPLY HERE';
            } else if (screenNum === totalScreens) {
                backBtn.style.display = 'none';
                nextBtn.style.display = 'none';
                headerBack.style.opacity = '0.3';
                headerBack.style.cursor = 'not-allowed';
            } else {
                backBtn.style.display = 'block';
                nextBtn.textContent = 'OK';
                nextBtn.style.display = 'block';
                headerBack.style.opacity = '1';
                headerBack.style.cursor = 'pointer';
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function nextScreen() {
            if (currentScreen === 0) {
                currentScreen = 1;
                showScreen(currentScreen);
                return;
            }

            if (!validateScreen(currentScreen)) {
                return;
            }

            saveResponses(currentScreen);

            if (currentScreen < totalScreens) {
                currentScreen++;
                showScreen(currentScreen);
            }

            // If reached thank you screen, submit the form
            if (currentScreen === totalScreens) {
                submitApplication();
            }
        }

        function previousScreen() {
            if (currentScreen > 0) {
                currentScreen--;
                showScreen(currentScreen);
            }
        }

        function goBack() {
            if (currentScreen > 0 && currentScreen < totalScreens) {
                previousScreen();
            }
        }

        function validateScreen(screenNum) {
            switch (screenNum) {
                case 1:
                    const firstName = document.getElementById('firstName').value.trim();
                    const lastName = document.getElementById('lastName').value.trim();
                    const phone = document.getElementById('phone').value.trim();
                    if (!firstName || !lastName || !phone) {
                        showAlert('Please fill in all required fields');
                        return false;
                    }
                    if (phone.length < 6) {
                        showAlert('Please enter a valid phone number');
                        return false;
                    }
                    break;
                case 2:
                    const age = document.getElementById('age').value.trim();
                    if (!age || age < 16 || age > 100) {
                        showAlert('Please enter a valid age (16-100)');
                        return false;
                    }
                    break;
                case 3:
                    const instagram = document.getElementById('instagram').value.trim();
                    if (!instagram) {
                        showAlert('Please enter your Instagram handle');
                        return false;
                    }
                    break;
                case 4:
                    const location = document.getElementById('location').value.trim();
                    if (!location) {
                        showAlert('Please enter your location');
                        return false;
                    }
                    break;
                case 5:
                    const profession = document.getElementById('profession').value.trim();
                    if (!profession) {
                        showAlert('Please enter your profession');
                        return false;
                    }
                    break;
                case 6:
                    const goals = document.getElementById('goals').value.trim();
                    if (!goals || goals.length < 10) {
                        showAlert('Please describe your fitness goals (at least 10 characters)');
                        return false;
                    }
                    break;
                case 7:
                    const obstacles = document.getElementById('obstacles').value.trim();
                    if (!obstacles || obstacles.length < 10) {
                        showAlert('Please describe your biggest obstacle (at least 10 characters)');
                        return false;
                    }
                    break;
                case 8:
                case 9:
                    if (!responses[`screen${screenNum}`]) {
                        showAlert('Please select an option');
                        return false;
                    }
                    break;
            }
            return true;
        }

        function showAlert(message) {
            alert(message);
        }

        function saveResponses(screenNum) {
            switch (screenNum) {
                case 1:
                    responses.firstName = document.getElementById('firstName').value.trim();
                    responses.lastName = document.getElementById('lastName').value.trim();
                    responses.countryCode = document.getElementById('countryCode').value;
                    responses.phone = document.getElementById('phone').value.trim();
                    break;
                case 2:
                    responses.age = document.getElementById('age').value.trim();
                    break;
                case 3:
                    responses.instagram = document.getElementById('instagram').value.trim();
                    break;
                case 4:
                    responses.location = document.getElementById('location').value.trim();
                    break;
                case 5:
                    responses.profession = document.getElementById('profession').value.trim();
                    break;
                case 6:
                    responses.goals = document.getElementById('goals').value.trim();
                    break;
                case 7:
                    responses.obstacles = document.getElementById('obstacles').value.trim();
                    break;
            }
        }

        function selectOption(screenNum, option, text) {
            const buttons = document.querySelectorAll(`#screen-${screenNum} .option-btn`);
            buttons.forEach(btn => btn.classList.remove('selected'));

            event.target.closest('.option-btn').classList.add('selected');

            responses[`screen${screenNum}`] = option;
            responses[`screen${screenNum}Text`] = text;

            setTimeout(() => {
                nextScreen();
            }, 300);
        }

        function submitApplication() {
            // Here you can send the data to your backend
            // For now, we'll just log it and show success
            console.log('Application Submitted:', responses);

            // Example: Send to your server
            // fetch('YOUR_API_ENDPOINT', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(responses)
            // });

            // Or send via email using a service like EmailJS
            // Or save to Google Sheets
            // Or use any backend service you prefer
        }

        // Add keyboard navigation
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && currentScreen > 0 && currentScreen < totalScreens) {
                const activeElement = document.activeElement;
                if (activeElement.tagName !== 'TEXTAREA') {
                    e.preventDefault();
                    nextScreen();
                }
            }
        });

        // Initialize
        showScreen(0);

        // Preload images for smoother transitions
        window.addEventListener('load', () => {
            backgroundImages.forEach(src => {
                const img = new Image();
                img.src = src;
            });
        });