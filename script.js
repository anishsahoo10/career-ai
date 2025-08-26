// Apple-style smooth animations
gsap.registerPlugin(ScrollTrigger, TextPlugin);

document.addEventListener('DOMContentLoaded', function() {
    initAppleAnimations();
    initScrollAnimations();
    initInteractiveElements();
});

function initAppleAnimations() {
    // Hero entrance animation
    const tl = gsap.timeline();
    
    tl.from('.title-main', {
        duration: 1.2,
        y: 100,
        opacity: 0,
        ease: 'power3.out'
    })
    .from('.title-sub', {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power3.out'
    }, '-=0.8')
    .from('.hero-subtitle', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power3.out'
    }, '-=0.6')
    .from('.hero-cta', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power3.out'
    }, '-=0.4')
    .from('.device-mockup', {
        duration: 1.5,
        scale: 0.8,
        rotationX: 45,
        rotationY: 15,
        opacity: 0,
        ease: 'power3.out'
    }, '-=0.6');

    // Device interface animations
    gsap.from('.voice-wave', {
        duration: 1,
        scale: 0,
        opacity: 0,
        ease: 'back.out(1.7)',
        delay: 2
    });

    gsap.from('.chat-bubble', {
        duration: 0.8,
        x: -50,
        opacity: 0,
        ease: 'power3.out',
        delay: 2.5
    });

    gsap.from('.ai-response', {
        duration: 0.8,
        y: 20,
        opacity: 0,
        ease: 'power3.out',
        delay: 3
    });
}

function initScrollAnimations() {
    // Feature showcase animations
    gsap.utils.toArray('.showcase-item').forEach((item, index) => {
        const content = item.querySelector('.showcase-content');
        const visual = item.querySelector('.showcase-visual');
        
        gsap.from(content.children, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1,
            y: 60,
            opacity: 0,
            stagger: 0.2,
            ease: 'power3.out'
        });

        gsap.from(visual, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            duration: 1.2,
            scale: 0.8,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.3
        });
    });

    // Skill bars animation
    ScrollTrigger.create({
        trigger: '.analysis-chart',
        start: 'top 80%',
        onEnter: () => {
            gsap.utils.toArray('.skill-bar').forEach((bar, index) => {
                const level = bar.getAttribute('data-level');
                gsap.to(bar, {
                    '--width': level + '%',
                    duration: 1.5,
                    delay: index * 0.2,
                    ease: 'power3.out',
                    onStart: () => {
                        bar.style.setProperty('--width', '0%');
                        gsap.set(bar, { '--width': '0%' });
                        gsap.to(bar, {
                            duration: 1.5,
                            delay: index * 0.2,
                            ease: 'power3.out',
                            onUpdate: function() {
                                const progress = this.progress();
                                const width = progress * level;
                                bar.querySelector('::after') || 
                                (bar.style.background = `linear-gradient(to right, #007aff ${width}%, #e5e5e7 ${width}%)`);
                            }
                        });
                    }
                });
            });
        }
    });

    // Professional skills animation
    ScrollTrigger.create({
        trigger: '.skills-grid',
        start: 'top 80%',
        onEnter: () => {
            gsap.from('.skill-card', {
                duration: 1,
                y: 60,
                opacity: 0,
                stagger: 0.2,
                ease: 'back.out(1.7)'
            });
            
            // Animate progress circles
            gsap.utils.toArray('.progress-circle').forEach(circle => {
                const progress = circle.getAttribute('data-progress');
                const degree = (progress / 100) * 360;
                
                gsap.to(circle, {
                    duration: 2,
                    delay: 0.5,
                    ease: 'power3.out',
                    onStart: () => {
                        circle.style.background = `conic-gradient(var(--apple-blue) ${degree}deg, #e5e5e7 ${degree}deg)`;
                    }
                });
            });
        }
    });
    
    // Learning path animation
    ScrollTrigger.create({
        trigger: '.learning-path',
        start: 'top 80%',
        onEnter: () => {
            gsap.from('.path-step', {
                duration: 0.8,
                x: -50,
                opacity: 0,
                stagger: 0.15,
                ease: 'power3.out'
            });
        }
    });

    // Timeline animation
    ScrollTrigger.create({
        trigger: '.roadmap-timeline',
        start: 'top 80%',
        onEnter: () => {
            gsap.from('.timeline-item', {
                duration: 0.8,
                x: -50,
                opacity: 0,
                stagger: 0.2,
                ease: 'power3.out'
            });
        }
    });

    // Tech grid animation
    gsap.from('.tech-item', {
        scrollTrigger: {
            trigger: '.technology',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.1,
        ease: 'power3.out'
    });

    // Stats counter animation
    ScrollTrigger.create({
        trigger: '.stats',
        start: 'top 80%',
        onEnter: () => {
            gsap.utils.toArray('.stat-number').forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                gsap.to(stat, {
                    duration: 2,
                    textContent: target,
                    roundProps: 'textContent',
                    ease: 'power3.out',
                    onUpdate: function() {
                        const current = Math.round(this.targets()[0].textContent);
                        if (target >= 1000) {
                            stat.textContent = (current / 1000).toFixed(0) + 'K+';
                        } else if (target === 24) {
                            stat.textContent = current + '/7';
                        } else {
                            stat.textContent = current + '%';
                        }
                    }
                });
            });
        }
    });

    // Final CTA animation
    gsap.from('.final-cta > div > *', {
        scrollTrigger: {
            trigger: '.final-cta',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: 'power3.out'
    });
}

function initInteractiveElements() {
    // Enhanced button hover effects
    gsap.utils.toArray('.btn-primary').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                duration: 0.4,
                scale: 1.05,
                rotationX: 5,
                ease: 'back.out(1.7)'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                duration: 0.4,
                scale: 1,
                rotationX: 0,
                ease: 'back.out(1.7)'
            });
        });
        
        btn.addEventListener('click', () => {
            gsap.to(btn, {
                duration: 0.1,
                scale: 0.95,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut'
            });
        });
    });

    // Parallax effects
    gsap.utils.toArray('.showcase-item').forEach(item => {
        const visual = item.querySelector('.showcase-visual');
        
        gsap.to(visual, {
            scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            y: -50,
            ease: 'none'
        });
    });

    // Enhanced device mockup interaction
    const deviceMockup = document.querySelector('.device-mockup');
    if (deviceMockup) {
        deviceMockup.addEventListener('mousemove', (e) => {
            const rect = deviceMockup.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
            const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
            
            gsap.to(deviceMockup, {
                duration: 0.6,
                rotationY: x * 15,
                rotationX: -y * 15,
                scale: 1.02,
                ease: 'power2.out'
            });
        });

        deviceMockup.addEventListener('mouseleave', () => {
            gsap.to(deviceMockup, {
                duration: 1,
                rotationY: -5,
                rotationX: 15,
                scale: 1,
                ease: 'elastic.out(1, 0.5)'
            });
        });
        
        // Add subtle floating animation
        gsap.to(deviceMockup, {
            duration: 4,
            y: -15,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut'
        });
    }
    
    // Enhanced tech item interactions
    gsap.utils.toArray('.tech-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                duration: 0.4,
                scale: 1.05,
                rotationY: 5,
                ease: 'back.out(1.7)'
            });
        });
        
        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                duration: 0.4,
                scale: 1,
                rotationY: 0,
                ease: 'back.out(1.7)'
            });
        });
    });

    // Enhanced continuous animations
    gsap.to('.voice-wave', {
        duration: 3,
        scale: 1.1,
        opacity: 0.8,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
    });

    // Advanced audio visualizer animation
    gsap.utils.toArray('.sound-wave').forEach((wave, index) => {
        gsap.to(wave, {
            duration: 0.8 + Math.random() * 0.4,
            scaleY: 0.3 + Math.random() * 1.7,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut',
            delay: index * 0.1
        });
        
        // Add random intensity changes
        gsap.to(wave, {
            duration: 2 + Math.random() * 2,
            opacity: 0.6 + Math.random() * 0.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: Math.random() * 2
        });
    });

    // Floating animation for tech items
    gsap.utils.toArray('.tech-item').forEach((item, index) => {
        gsap.to(item, {
            duration: 3 + index * 0.5,
            y: -10,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut',
            delay: index * 0.2
        });
    });

    // Navbar scroll effect
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {
            className: 'scrolled',
            targets: '.navbar'
        }
    });

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: target,
                    ease: 'power3.inOut'
                });
            }
        });
    });
}

// Enhanced dynamic styles and interactions
const style = document.createElement('style');
style.textContent = `
    .skill-bar::after {
        animation: fillBar 2s ease-out forwards;
    }
    
    @keyframes fillBar {
        from { width: 0%; }
        to { width: var(--width, 0%); }
    }
    
    .navbar.scrolled {
        background: rgba(0, 0, 0, 0.95);
        backdrop-filter: blur(30px);
    }
    
    .voice-visualization:hover .sound-wave {
        animation-duration: 0.3s;
        transform: scaleY(2);
    }
    
    .tech-item:hover .tech-icon {
        animation: float 2s ease-in-out infinite;
    }
`;
document.head.appendChild(style);

// Add premium cursor effects
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.custom-cursor');
    if (!cursor) {
        const newCursor = document.createElement('div');
        newCursor.className = 'custom-cursor';
        newCursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: rgba(0, 122, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
        `;
        document.body.appendChild(newCursor);
    }
    
    const cursorElement = document.querySelector('.custom-cursor');
    if (cursorElement) {
        cursorElement.style.left = e.clientX - 10 + 'px';
        cursorElement.style.top = e.clientY - 10 + 'px';
    }
});

// Add interactive elements hover effects
document.querySelectorAll('button, a, .tech-item').forEach(element => {
    element.addEventListener('mouseenter', () => {
        const cursor = document.querySelector('.custom-cursor');
        if (cursor) {
            cursor.style.transform = 'scale(2)';
            cursor.style.background = 'rgba(0, 122, 255, 0.5)';
        }
    });
    
    element.addEventListener('mouseleave', () => {
        const cursor = document.querySelector('.custom-cursor');
        if (cursor) {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'rgba(0, 122, 255, 0.3)';
        }
    });
});

// Add scroll-based audio visualizer intensity
ScrollTrigger.create({
    trigger: '.voice-visualization',
    start: 'top 80%',
    end: 'bottom 20%',
    onEnter: () => {
        gsap.utils.toArray('.sound-wave').forEach((wave, index) => {
            gsap.to(wave, {
                duration: 0.5,
                scaleY: 1.5 + Math.random(),
                ease: 'power2.out',
                delay: index * 0.05
            });
        });
    },
    onLeave: () => {
        gsap.utils.toArray('.sound-wave').forEach(wave => {
            gsap.to(wave, {
                duration: 0.5,
                scaleY: 0.5,
                ease: 'power2.out'
            });
        });
    }
});