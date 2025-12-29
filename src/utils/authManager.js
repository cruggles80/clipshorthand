// Authentication manager for local storage-based user management

const USERS_KEY = 'clipshorthand_users';
const CURRENT_USER_KEY = 'clipshorthand_current_user';

// Get all users from local storage
export const getAllUsers = () => {
  try {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error reading users:', error);
    return [];
  }
};

// Save users to local storage
const saveUsers = (users) => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
  } catch (error) {
    console.error('Error saving users:', error);
    return false;
  }
};

// Register a new user
export const registerUser = (email, password, displayName = '') => {
  const users = getAllUsers();
  
  // Check if user already exists
  const existingUser = users?.find(user => user?.email?.toLowerCase() === email?.toLowerCase());
  if (existingUser) {
    return { success: false, error: 'User with this email already exists' };
  }
  
  // Create new user
  const newUser = {
    id: `user_${Date.now()}_${Math.random()?.toString(36)?.substr(2, 9)}`,
    email: email?.toLowerCase(),
    password, // In production, this should be hashed
    displayName: displayName || email?.split('@')?.[0],
    createdAt: new Date()?.toISOString(),
    lastLogin: null,
  };
  
  users?.push(newUser);
  
  if (saveUsers(users)) {
    return { success: true, user: { ...newUser, password: undefined } };
  }
  
  return { success: false, error: 'Failed to save user data' };
};

// Login user
export const loginUser = (email, password) => {
  const users = getAllUsers();
  
  const user = users?.find(
    u => u?.email?.toLowerCase() === email?.toLowerCase() && u?.password === password
  );
  
  if (!user) {
    return { success: false, error: 'Invalid email or password' };
  }
  
  // Update last login
  user.lastLogin = new Date()?.toISOString();
  saveUsers(users);
  
  // Save current user session
  const userSession = { ...user, password: undefined };
  try {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userSession));
    return { success: true, user: userSession };
  } catch (error) {
    return { success: false, error: 'Failed to create session' };
  }
};

// Logout user
export const logoutUser = () => {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to logout' };
  }
};

// Get current logged-in user
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error reading current user:', error);
    return null;
  }
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

// Validate email format
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex?.test(email);
};

// Validate password strength
export const validatePassword = (password) => {
  const errors = [];
  
  if (password?.length < 8) {
    errors?.push('Password must be at least 8 characters long');
  }
  if (!/[A-Z]/?.test(password)) {
    errors?.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/?.test(password)) {
    errors?.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/?.test(password)) {
    errors?.push('Password must contain at least one number');
  }
  
  return {
    isValid: errors?.length === 0,
    errors,
    strength: password?.length < 8 ? 'weak' : errors?.length > 2 ? 'weak' : errors?.length > 0 ? 'medium' : 'strong'
  };
};