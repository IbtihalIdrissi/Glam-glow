document.addEventListener('DOMContentLoaded', () => {
    // ==== Navbar Scroll Effect ====
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==== Cart Functionality ====
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const cartCountEl = document.getElementById('cart-count');
    const toast = document.getElementById('toast');
    let cartCount = 0;

    // ==== Cart Sound Generator ====
    const playCartSound = () => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            const audioCtx = new (AudioContext)();
            const oscillator = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            oscillator.type = 'sine'; // Son doux (onde sinusoïdale)
            // Fréquence qui glisse doucement pour faire "ding" (La5 -> Do#6)
            oscillator.frequency.setValueAtTime(880, audioCtx.currentTime); 
            oscillator.frequency.exponentialRampToValueAtTime(1108.73, audioCtx.currentTime + 0.1); 
            
            // Volume pour ne pas saturer l'oreille (Fade in/Fade out)
            gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.15, audioCtx.currentTime + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
            
            oscillator.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.4);
        } catch (error) {
            console.log("Audio non supporté", error);
        }
    };

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productName = e.target.getAttribute('data-name');
            
            // Jouer le son magique 🎵
            playCartSound();

            // Update cart count
            cartCount++;
            cartCountEl.textContent = cartCount;

            // Animate cart icon
            const cartIcon = document.getElementById('cart-icon');
            cartIcon.style.transform = 'scale(1.3)';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
            }, 300);

            // Show Toast
            toast.textContent = `${productName} ajouté au panier ! 🛍️`;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    });

    // ==== Scroll Reveal Animation (Simple Implementation) ====
    const elementsToReveal = document.querySelectorAll('.product-card, .about-container');
    
    const revealElements = () => {
        elementsToReveal.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            // Add a simple inline fade-in logic or toggle a class if needed
            if (elementTop < windowHeight - 100) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Set initial state for reveal elements
    elementsToReveal.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)';
    });

    window.addEventListener('scroll', revealElements);
    // Trigger once on load
    setTimeout(revealElements, 100);
});
