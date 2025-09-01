
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

function validateFullName(name) {
    if (!name.trim()) {
        return 'Full name is required';
    }
    if (name.trim().length < 2) {
        return 'Full name must be at least 2 characters long';
    }
    if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
        return 'Full name can only contain letters and spaces';
    }
    return '';
}

function validateEmail(email) {
    if (!email.trim()) {
        return 'Email address is required';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
        return 'Please enter a valid email address';
    }
    
    return '';
}

function validateSubject(subject) {
    if (!subject.trim()) {
        return 'Subject is required';
    }
    if (subject.trim().length < 3) {
        return 'Subject must be at least 3 characters long';
    }
    if (subject.trim().length > 100) {
        return 'Subject must be less than 100 characters';
    }
    return '';
}

function validateMessage(message) {
    if (!message.trim()) {
        return 'Message is required';
    }
    if (message.trim().length < 10) {
        return 'Message must be at least 10 characters long';
    }
    if (message.trim().length > 1000) {
        return 'Message must be less than 1000 characters';
    }
    return '';
}

function showError(fieldId, errorMessage) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    const formGroup = field.closest('.form-group');
    
    errorElement.textContent = errorMessage;
    formGroup.classList.add('error');
}

function clearError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    const formGroup = field.closest('.form-group');
    
    errorElement.textContent = '';
    formGroup.classList.remove('error');
}

function validateField(fieldId, validationFunction) {
    const field = document.getElementById(fieldId);
    const value = field.value;
    const error = validationFunction(value);
    
    if (error) {
        showError(fieldId, error);
    } else {
        clearError(fieldId);
    }
}

function validateForm() {
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    let isValid = true;
   
    const fullNameError = validateFullName(fullName);
    const emailError = validateEmail(email);
    const subjectError = validateSubject(subject);
    const messageError = validateMessage(message);
    
    if (fullNameError) {
        showError('fullName', fullNameError);
        isValid = false;
    }
    
    if (emailError) {
        showError('email', emailError);
        isValid = false;
    }
    
    if (subjectError) {
        showError('subject', subjectError);
        isValid = false;
    }
    
    if (messageError) {
        showError('message', messageError);
        isValid = false;
    }
    
    return isValid;
}

function showSuccess() {
    contactForm.style.display = 'none';
    successMessage.classList.remove('hidden');
}


function resetForm() {
    contactForm.reset();
   
    ['fullName', 'email', 'subject', 'message'].forEach(fieldId => {
        clearError(fieldId);
    });
}

function handleSubmit(event) {
    event.preventDefault();
    
    if (!validateForm()) {
        return;
    }

    showSuccess();
}


function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        setTheme(prefersDark ? 'dark' : 'light');
    }
}


document.addEventListener('DOMContentLoaded', function() {
   
    initializeTheme();
    
    
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
   
    contactForm.addEventListener('submit', handleSubmit);
    
    
    document.getElementById('fullName').addEventListener('blur', () => {
        validateField('fullName', validateFullName);
    });
    
    document.getElementById('email').addEventListener('blur', () => {
        validateField('email', validateEmail);
    });
    
    document.getElementById('subject').addEventListener('blur', () => {
        validateField('subject', validateSubject);
    });
    
    document.getElementById('message').addEventListener('blur', () => {
        validateField('message', validateMessage);
    });
    
    
    document.getElementById('fullName').addEventListener('input', () => {
        if (document.getElementById('fullNameError').textContent) {
            clearError('fullName');
        }
    });
    
    document.getElementById('email').addEventListener('input', () => {
        if (document.getElementById('emailError').textContent) {
            clearError('email');
        }
    });
    
    document.getElementById('subject').addEventListener('input', () => {
        if (document.getElementById('subjectError').textContent) {
            clearError('subject');
        }
    });
    
    document.getElementById('message').addEventListener('input', () => {
        if (document.getElementById('messageError').textContent) {
            clearError('message');
        }
    });
    
    
    document.getElementById('message').addEventListener('keydown', function(event) {
        if (event.key === 'Enter' && event.ctrlKey) {
            event.preventDefault();
            contactForm.dispatchEvent(new Event('submit'));
        }
    });
});

