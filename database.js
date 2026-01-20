// Database setup for Pabili App
// Using localStorage for client-side storage (for demo purposes)
// In production, this would be replaced with a proper backend database

class UserDatabase {
    constructor() {
        this.initializeDatabase();
    }

    initializeDatabase() {
        // Create users table if it doesn't exist
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify([]));
        }
    }

    // Register new user
    signUp(userData) {
        console.log('=== DATABASE DEBUG ===');
        console.log('Current users before sign-up:', this.getAllUsers());
        console.log('Attempting to sign up user:', userData);
        
        const users = this.getAllUsers();
        
        // Check if user already exists
        if (this.userExists(userData.username)) {
            console.log('Username already exists:', userData.username);
            return { success: false, message: 'Username already registered' };
        }

        // Create new user object
        const newUser = {
            id: Date.now().toString(), // Simple ID generation
            username: userData.username,
            phone: userData.phone,
            address: userData.address,
            password: userData.password, // In production, this should be hashed
            createdAt: new Date().toISOString()
        };

        console.log('New user object created:', newUser);
        
        users.push(newUser);
        console.log('Users array after push:', users);
        
        this.saveUsers(users);
        console.log('Save completed');
        
        // Verify save
        const savedUsers = this.getAllUsers();
        console.log('Users in storage after save:', savedUsers);
        
        return { success: true, message: 'User registered successfully', user: newUser };
    }

    // Login user
    login(username, password) {
        const users = this.getAllUsers();
        const user = users.find(u => (u.username === username || u.name === username) && u.password === password);
        
        if (user) {
            // Set current user in session
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, message: 'Login successful', user: user };
        } else {
            return { success: false, message: 'Invalid username or password' };
        }
    }

    // Logout user
    logout() {
        localStorage.removeItem('currentUser');
        return { success: true, message: 'Logged out successfully' };
    }

    // Get current logged-in user
    getCurrentUser() {
        const currentUser = localStorage.getItem('currentUser');
        return currentUser ? JSON.parse(currentUser) : null;
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.getCurrentUser() !== null;
    }

    // Clear all users from database
    clearDatabase() {
        localStorage.removeItem('users');
        localStorage.removeItem('currentUser');
        console.log('Database cleared successfully');
        return { success: true, message: 'Database cleared' };
    }

    // Get all users
    getAllUsers() {
        const users = localStorage.getItem('users');
        return users ? JSON.parse(users) : [];
    }

    // Save users to storage
    saveUsers(users) {
        try {
            const usersJson = JSON.stringify(users);
            console.log('Attempting to save:', usersJson);
            console.log('Users array length:', users.length);
            
            localStorage.setItem('users', usersJson);
            console.log('localStorage.setItem called');
            
            // Immediate verification
            const savedData = localStorage.getItem('users');
            console.log('Immediate verification - saved data:', savedData);
            console.log('Save successful:', savedData === usersJson);
            
            if (savedData !== usersJson) {
                console.error('CRITICAL: Data mismatch after save!');
                console.error('Expected:', usersJson);
                console.error('Actual:', savedData);
            }
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return { success: false, message: 'Failed to save data' };
        }
        return { success: true, message: 'Data saved successfully' };
    }

    // Check if user already exists
    userExists(username) {
        const users = this.getAllUsers();
        return users.some(u => u.username === username);
    }

    // Get user by ID
    getUserById(userId) {
        const users = this.getAllUsers();
        return users.find(u => u.id === userId);
    }

    // Update user profile
    updateUser(userId, updateData) {
        const users = this.getAllUsers();
        const userIndex = users.findIndex(u => u.id === userId);
        
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updateData };
            this.saveUsers(users);
            return { success: true, message: 'Profile updated successfully', user: users[userIndex] };
        } else {
            return { success: false, message: 'User not found' };
        }
    }

    // Delete user account
    deleteUser(userId) {
        const users = this.getAllUsers();
        const filteredUsers = users.filter(u => u.id !== userId);
        this.saveUsers(filteredUsers);
        return { success: true, message: 'Account deleted successfully' };
    }
}

// Initialize database
const userDB = new UserDatabase();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UserDatabase;
}
