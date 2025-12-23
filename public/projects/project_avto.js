const routesData = {
            "routes": [
                {
                    "id": 1,
                    "name": "Mountain Serpentine",
                    "description": "Breathtaking route through mountain passes with stunning views and winding roads.",
                    "length": "350 km",
                    "duration": "3 days",
                    "image": "https://images.unsplash.com/photo-1534008897995-27a23e859048?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1674&q=80"
                },
                {
                    "id": 2,
                    "name": "Coastal Highway",
                    "description": "Scenic route along the coastline with endless sea views and cozy coastal towns.",
                    "length": "480 km",
                    "duration": "5 days",
                    "image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1740&q=80"
                },
                {
                    "id": 3,
                    "name": "Forest Adventure",
                    "description": "Route through dense forests and national parks with wildlife spotting opportunities.",
                    "length": "220 km",
                    "duration": "2 days",
                    "image": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=c crop&w=1740&q=80"
                }
            ]
        };

        // Create particles
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 30;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                // Random properties
                const size = Math.random() * 10 + 2;
                const posX = Math.random() * 100;
                const posY = Math.random() * 100;
                const delay = Math.random() * 5;
                const duration = Math.random() * 5 + 5;
                
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                particle.style.left = `${posX}%`;
                particle.style.top = `${posY}%`;
                particle.style.animationDelay = `${delay}s`;
                particle.style.animationDuration = `${duration}s`;
                particle.style.opacity = Math.random() * 0.5 + 0.1;
                
                particlesContainer.appendChild(particle);
            }
        }

        // Animations on scroll
        document.addEventListener('DOMContentLoaded', function() {
            const header = document.getElementById('header');
            const menuToggle = document.getElementById('menuToggle');
            const navMenu = document.getElementById('navMenu');
            
            // Create particles
            createParticles();
            
            // Hide/show header on scroll
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
            
            // Mobile menu
            menuToggle.addEventListener('click', function() {
                navMenu.classList.toggle('active');
            });
            
            // Smooth scrolling
            document.querySelectorAll('nav a, .btn[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                        
                        // Close mobile menu after click
                        if (navMenu.classList.contains('active')) {
                            navMenu.classList.remove('active');
                        }
                    }
                });
            });
            
            // Animation for elements on scroll
            const animatedElements = document.querySelectorAll('.feature-card, .destination-card, .pricing-card');
            
            function checkVisibility() {
                animatedElements.forEach(element => {
                    const elementPosition = element.getBoundingClientRect();
                    if (elementPosition.top < window.innerHeight - 100) {
                        element.classList.add('visible');
                    }
                });
            }
            
            // Check on load and scroll
            checkVisibility();
            window.addEventListener('scroll', checkVisibility);
            
            // Testimonial slider
            const testimonials = document.querySelectorAll('.testimonial');
            const dots = document.querySelectorAll('.testimonial-dot');
            let currentTestimonial = 0;
            
            function showTestimonial(index) {
                testimonials.forEach(testimonial => testimonial.classList.remove('active'));
                dots.forEach(dot => dot.classList.remove('active'));
                
                testimonials[index].classList.add('active');
                dots[index].classList.add('active');
                currentTestimonial = index;
            }
            
            dots.forEach(dot => {
                dot.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    showTestimonial(index);
                });
            });
            
            // Auto-switch testimonials
            setInterval(() => {
                currentTestimonial = (currentTestimonial + 1) % testimonials.length;
                showTestimonial(currentTestimonial);
            }, 5000);
            
            // Video play functionality
            const videoOverlay = document.querySelector('.video-overlay');
            const video = document.querySelector('video');
            
            videoOverlay.addEventListener('click', function() {
                video.play();
                video.controls = true;
                videoOverlay.style.display = 'none';
            });
            
            // Animated statistics
            function animateStats() {
                const stat1 = document.getElementById('stat1');
                const stat2 = document.getElementById('stat2');
                const stat3 = document.getElementById('stat3');
                const stat4 = document.getElementById('stat4');
                
                const targetValues = [125, 3500, 15, 8];
                const duration = 2000;
                const interval = 20;
                
                const steps = duration / interval;
                const increments = targetValues.map(value => value / steps);
                
                const currentValues = [0, 0, 0, 0];
                
                const statInterval = setInterval(() => {
                    let allCompleted = true;
                    
                    for (let i = 0; i < 4; i++) {
                        if (currentValues[i] < targetValues[i]) {
                            currentValues[i] += increments[i];
                            allCompleted = false;
                        } else {
                            currentValues[i] = targetValues[i];
                        }
                        
                        document.getElementById(`stat${i+1}`).textContent = Math.round(currentValues[i]);
                    }
                    
                    if (allCompleted) {
                        clearInterval(statInterval);
                    }
                }, interval);
            }
            
            // Initialize stats animation when stats section is in view
            const statsSection = document.getElementById('stats');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateStats();
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(statsSection);
        });