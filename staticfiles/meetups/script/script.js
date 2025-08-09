document.addEventListener('DOMContentLoaded', function() {
    // Select all buttons on the page
    const buttons = document.querySelectorAll('button');

    buttons.forEach(button => {
        // Add a hover effect
        button.addEventListener('mouseenter', function() {
            button.style.transform = 'scale(1.05) rotate(-2deg)';
            button.style.backgroundColor = '#007bff';
            button.style.color = '#fff';
            button.style.boxShadow = '0 4px 12px rgba(0, 123, 255, 0.2)';
            button.style.transition = 'all 0.2s';
        });

        button.addEventListener('mouseleave', function() {
            button.style.transform = 'scale(1) rotate(0deg)';
            button.style.backgroundColor = '';
            button.style.color = '';
            button.style.boxShadow = '';
        });

        // Add a click effect
        button.addEventListener('mousedown', function(e) {
            button.style.transform = 'scale(0.97) rotate(-1deg)';

            // Ripple effect
            let ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255,255,255,0.6)';
            ripple.style.pointerEvents = 'none';
            ripple.style.width = ripple.style.height = Math.max(button.offsetWidth, button.offsetHeight) + 'px';
            ripple.style.left = (e.offsetX - button.offsetWidth / 2) + 'px';
            ripple.style.top = (e.offsetY - button.offsetHeight / 2) + 'px';
            ripple.style.transform = 'scale(0)';
            ripple.style.opacity = '1';
            ripple.style.transition = 'transform 0.4s, opacity 0.8s';

            button.style.position = 'relative';
            button.appendChild(ripple);

            setTimeout(() => {
                ripple.style.transform = 'scale(2)';
                ripple.style.opacity = '0';
            }, 10);

            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 800);
        });

        button.addEventListener('mouseup', function() {
            button.style.transform = 'scale(1.05) rotate(-2deg)';
        });
    });
});