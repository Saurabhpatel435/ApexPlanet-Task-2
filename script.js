document.addEventListener('DOMContentLoaded', () => {

    // --- 1. FORM VALIDATION LOGIC ---
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');

    // Real-time input clear on typing
    nameInput.addEventListener('input', () => validateName());
    emailInput.addEventListener('input', () => validateEmail());

    function validateName() {
        if (nameInput.value.trim() === '') {
            showError(nameInput, nameError, 'Name is required');
            return false;
        } else {
            clearError(nameInput, nameError);
            return true;
        }
    }

    function validateEmail() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const value = emailInput.value.trim();

        if (value === '') {
            showError(emailInput, emailError, 'Email is required');
            return false;
        } else if (!emailRegex.test(value)) {
            showError(emailInput, emailError, 'Please enter a valid email');
            return false;
        } else {
            clearError(emailInput, emailError);
            return true;
        }
    }

    function showError(input, errorElement, message) {
        input.classList.add('invalid');
        errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        input.classList.remove('invalid');
        errorElement.textContent = '';
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();

        if (isNameValid && isEmailValid) {
            showToast('Form submitted successfully!');
            contactForm.reset();
        }
    });


    // --- 2. DYNAMIC TO-DO LIST LOGIC ---
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    addTaskBtn.addEventListener('click', addTask);
    
    // Add task on Enter Key press
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    function addTask() {
        const text = taskInput.value.trim();

        if (text === '') {
            showToast('Please enter a task description!', true);
            return;
        }

        // Create Task List Element
        const li = document.createElement('li');
        li.className = 'task-item';

        li.innerHTML = `
            <span class="task-text">${escapeHTML(text)}</span>
            <button class="delete-btn" title="Delete Task">
                <i class="fa-regular fa-trash-can"></i>
            </button>
        `;

        // Delete functionality with fade-out
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.style.opacity = '0';
            li.style.transform = 'scale(0.9)';
            setTimeout(() => li.remove(), 200);
        });

        taskList.prepend(li);
        taskInput.value = '';
        showToast('Task added to board!');
    }

    // Helper to sanitize XSS inputs
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }


    // --- 3. TOAST NOTIFICATION UTILITY ---
    function showToast(msg, isError = false) {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toastMsg');
        const icon = toast.querySelector('.toast-icon');

        toastMsg.textContent = msg;
        
        if (isError) {
            toast.style.borderColor = 'var(--danger)';
            icon.className = 'fa-solid fa-circle-exclamation toast-icon';
            icon.style.color = 'var(--danger)';
        } else {
            toast.style.borderColor = 'var(--accent)';
            icon.className = 'fa-solid fa-circle-check toast-icon';
            icon.style.color = 'var(--accent)';
        }

        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }

});