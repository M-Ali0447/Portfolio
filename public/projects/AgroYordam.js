// Mobile menu toggle
        const mobileMenu = document.getElementById('mobileMenu');
        const navLinks = document.getElementById('navLinks');
        
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                navLinks.classList.remove('active');
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Simple form submission (for demo purposes)
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                if(this.getAttribute('href') === '#bog\'lanish' || this.textContent === 'Demo So\'rov Yuborish') {
                    e.preventDefault();
                    alert('Rahmat! Demo so\'rovingiz qabul qilindi. Tez orada siz bilan bog\'lanamiz.');
                }
            });
        });

        // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

// Intersection Observer ga yangi elementlarni qo'shish
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate child elements with delay
            const elementsToAnimate = [
                '.stat-card', '.problem-card', '.step', '.ai-tech-card', 
                '.timeline-item', '.why-card', '.budget-card', '.ai-stat', 
                '.ai-main-card', '.crops-diseases-section', '.model-card', 
                '.team-member', '.spec-item', '.arch-card'
            ];
            
            elementsToAnimate.forEach(selector => {
                if (entry.target.querySelectorAll(selector).length > 0) {
                    const children = entry.target.querySelectorAll(selector);
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('animated');
                        }, index * 200);
                    });
                }
            });
            
            // Animate AI features separately
            if (entry.target.querySelectorAll('.ai-feature').length > 0) {
                const aiFeatures = entry.target.querySelectorAll('.ai-feature');
                aiFeatures.forEach((feature, index) => {
                    setTimeout(() => {
                        feature.classList.add('animated');
                    }, index * 300);
                });
            }
        }
    });
}, observerOptions);
        // Observe all sections
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });

        // Add typing effect to hero title
        document.addEventListener('DOMContentLoaded', function() {
            const heroTitle = document.querySelector('.hero h1');
            const originalText = heroTitle.textContent;
            heroTitle.textContent = '';
            let i = 0;
            const typeWriter = () => {
                if (i < originalText.length) {
                    heroTitle.textContent += originalText.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            };
            setTimeout(typeWriter, 500);
        });

        