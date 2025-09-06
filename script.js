// Quiz Card Functionality
document.addEventListener('DOMContentLoaded', function() {
    const quizBtn = document.getElementById('quizBtn');
    const answer = document.getElementById('answer');
    let isAnswerVisible = false;

    quizBtn.addEventListener('click', function() {
        if (isAnswerVisible) {
            // Hide answer
            answer.classList.remove('show');
            quizBtn.textContent = 'Show Answer';
            isAnswerVisible = false;
        } else {
            // Show answer
            answer.classList.add('show');
            quizBtn.textContent = 'Hide Answer';
            isAnswerVisible = true;
        }
    });

    // Email Form Validation
    const emailForm = document.getElementById('emailForm');
    const emailInput = document.getElementById('email');
    const errorMessage = document.getElementById('errorMessage');

    // Function to validate email
    function validateEmail(email) {
        return email.includes('@') && email.trim() !== '';
    }

    // Function to show error state
    function showError() {
        emailInput.classList.add('error');
        errorMessage.classList.add('show');
    }

    // Function to hide error state
    function hideError() {
        emailInput.classList.remove('error');
        errorMessage.classList.remove('show');
    }

    // Real-time validation on input
    emailInput.addEventListener('input', function() {
        if (emailInput.classList.contains('error')) {
            hideError();
        }
    });

    // Form submission validation
    emailForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailValue = emailInput.value.trim();
        
        if (!validateEmail(emailValue)) {
            showError();
            return false;
        }
        
        // If validation passes
        hideError();
        
        // Simulate successful submission
        alert('Email submitted successfully!');
        emailInput.value = '';
    });

    // Add smooth scrolling for better UX
    const sections = document.querySelectorAll('section');
    
    // Add intersection observer for fade-in animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Initially hide sections for animation
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Add loading animation for images
    const images = document.querySelectorAll('.gallery-item img');
    
    images.forEach((img, index) => {
        // Set initial opacity for loading effect
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        img.addEventListener('load', function() {
            console.log(`Image ${index + 1} loaded successfully`);
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            console.error(`Image ${index + 1} failed to load:`, this.src);
            // Show image even if it fails to load properly
            this.style.opacity = '1';
        });
        
        // Fallback: show image after 2 seconds even if load event doesn't fire
        setTimeout(() => {
            if (img.style.opacity === '0') {
                console.log(`Fallback: showing image ${index + 1}`);
                img.style.opacity = '1';
            }
        }, 2000);
    });
});