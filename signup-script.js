document.addEventListener('DOMContentLoaded', function() {
    console.log('=== SIGNUP PAGE LOADED ===');
    console.log('localStorage key "users":', localStorage.getItem('users'));
    console.log('Current users count:', userDB.getAllUsers().length);
    
    // SYNC: Save current users to sessionStorage for login page
    const currentUsers = userDB.getAllUsers();
    if (currentUsers.length > 0) {
        sessionStorage.setItem('pabili_sync', JSON.stringify(currentUsers));
        console.log('Saved users to sessionStorage for sync');
    }
    
    const signupForm = document.getElementById('signup-form');
    
    if (!signupForm) {
        console.error('Signup form not found!');
        return;
    }
    
    console.log('Signup form found, adding event listener');
    
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Form submitted!');
        
        // Get form values
        const username = document.getElementById('username').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const address = document.getElementById('address').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        // Debug logging
        console.log('=== SIGN UP DEBUG ===');
        console.log('Form submitted');
        console.log('Username:', username);
        console.log('Phone:', phone);
        console.log('Address:', address);
        console.log('Password:', password);
        console.log('Confirm Password:', confirmPassword);
        console.log('All fields filled:', !!(username && phone && address && password && confirmPassword));
        
        // Validate form
        if (!validateForm(username, phone, address, password, confirmPassword)) {
            console.log('Validation failed');
            console.log('Stopping sign-up process');
            return;
        }
        
        console.log('Validation passed, proceeding to database...');
        
        // Create user data object
        const userData = {
            username: username,
            phone: phone,
            address: address,
            password: password
        };
        
        console.log('User data object created:', userData);
        
        // Sign up user
        console.log('Calling userDB.signUp...');
        const result = userDB.signUp(userData);
        
        console.log('Sign up result:', result);
        console.log('localStorage after signup:', localStorage.getItem('users'));
        
        // SYNC: Update sessionStorage after successful signup
        if (result.success) {
            const updatedUsers = userDB.getAllUsers();
            sessionStorage.setItem('pabili_sync', JSON.stringify(updatedUsers));
            console.log('Updated sessionStorage with new user');
        }
        
        if (result.success) {
            console.log('Sign up successful!');
            alert('Account created successfully! You can now log in.');
            window.location.href = 'login.html';
        } else {
            console.log('Sign up failed with error:', result.message);
            alert('Sign up failed: ' + result.message);
        }
    });
});

function validateForm(username, phone, address, password, confirmPassword) {
    // Ensure userData is always a plain object with strings
    console.log('=== VALIDATION DEBUG ===');
    console.log('Username type:', typeof username, 'value:', username);
    console.log('Phone type:', typeof phone, 'value:', phone);
    console.log('Address type:', typeof address, 'value:', address);
    console.log('Password type:', typeof password, 'value:', password);
    console.log('Confirm Password type:', typeof confirmPassword, 'value:', confirmPassword);
    
    // Strictly block empty values
    if (!username || typeof username !== 'string' || username.trim() === '') {
        alert('Username is required and must be a string');
        return false;
    }
    
    if (!phone || typeof phone !== 'string' || phone.trim() === '') {
        alert('Phone number is required and must be a string');
        return false;
    }
    
    if (!address || typeof address !== 'string' || address.trim() === '') {
        alert('Address is required and must be a string');
        return false;
    }
    
    if (!password || typeof password !== 'string' || password.trim() === '') {
        alert('Password is required and must be a string');
        return false;
    }
    
    if (!confirmPassword || typeof confirmPassword !== 'string' || confirmPassword.trim() === '') {
        alert('Password confirmation is required and must be a string');
        return false;
    }
    
    // Validate username (alphanumeric, 3-20 chars)
    const usernameRegex = /^[a-zA-Z0-9]{3,20}$/;
    if (!usernameRegex.test(username.trim())) {
        alert('Username must be 3-20 characters (letters and numbers only)');
        return false;
    }
    
    // Validate phone
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        alert('Please enter a valid phone number');
        return false;
    }
    
    // Validate password
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return false;
    }
    
    // Validate password confirmation
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return false;
    }
    
    console.log('Validation passed!');
    return true;
}

function goHome() {
    window.location.href = 'index.html';
}
