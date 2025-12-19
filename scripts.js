
        // Initialize AOS animations
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });

        // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        mobileMenuBtn.addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });

        // Animated counters
        function animateCounter(elementId, targetValue, duration = 2000) {
            const element = document.getElementById(elementId);
            let startValue = 0;
            const increment = targetValue / (duration / 16);
            
            const timer = setInterval(() => {
                startValue += increment;
                if (startValue >= targetValue) {
                    element.textContent = targetValue;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(startValue);
                }
            }, 16);
        }

        // Animate progress bars
        function animateProgressBar(barId, valueId, targetValue, color) {
            const bar = document.getElementById(barId);
            const value = document.getElementById(valueId);
            
            let currentValue = 0;
            const increment = targetValue / 100;
            
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= targetValue) {
                    currentValue = targetValue;
                    clearInterval(timer);
                }
                
                bar.style.width = currentValue + '%';
                bar.style.background = color;
                value.textContent = Math.floor(currentValue) + '%';
            }, 20);
        }

        // Initialize animations when page loads
        window.addEventListener('load', function() {
            // Animate counters
            setTimeout(() => {
                animateCounter('highRiskCount', 124);
                animateCounter('documentsReviewed', 85);
                animateCounter('expertPanels', 12);
                animateCounter('totalIssues', 124);
                animateCounter('highRiskIssues', 36);
                animateCounter('mediumRiskIssues', 32);
                animateCounter('documentsCount', 85);
            }, 500);

            // Animate progress bars
            setTimeout(() => {
                animateProgressBar('mediaImpactBar', 'mediaImpactValue', 88, '#D32F2F');
                animateProgressBar('privacyImpactBar', 'privacyImpactValue', 85, '#FF9800');
                animateProgressBar('speechImpactBar', 'speechImpactValue', 90, '#FF9800');
                animateProgressBar('financialImpactBar', 'financialImpactValue', 75, '#3F51B5');
            }, 1500);

            // Card hover effects
            document.querySelectorAll('.card').forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-15px)';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });

            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 100,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Form submission
            const feedbackForm = document.getElementById('feedbackForm');
            if (feedbackForm) {
                feedbackForm.addEventListener('submit', async function(e) {
                    e.preventDefault();
                    
                    const submitBtn = this.querySelector('button[type="submit"]');
                    const originalText = submitBtn.innerHTML;
                    
                    // Show loading state
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                    submitBtn.disabled = true;
                    
                    try {
                        const formData = new FormData(this);
                        const response = await fetch(this.action, {
                            method: 'POST',
                            body: formData,
                            headers: {
                                'Accept': 'application/json'
                            }
                        });
                        
                        if (response.ok) {
                            alert('Thank you for your feedback!');
                            this.reset();
                        } else {
                            alert('There was an error sending your feedback. Please try again.');
                        }
                    } catch (error) {
                        alert('There was an error sending your feedback. Please try again.');
                    } finally {
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }
                });
            }
        });

        // Add ripple effect to buttons
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const ripple = document.createElement('span');
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Add CSS for ripple effect
        const rippleStyle = document.createElement('style');
        rippleStyle.textContent = `
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            }
            
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(rippleStyle);