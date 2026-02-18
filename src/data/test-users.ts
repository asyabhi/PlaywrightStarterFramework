/**
 * Test user data
 * Contains fixtures for different user types
 */
export const testUsers = {
  admin: {
    username: 'admin@example.com',
    password: 'AdminPassword123!',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin',
  },
  standardUser: {
    username: 'user@example.com',
    password: 'UserPassword123!',
    firstName: 'Standard',
    lastName: 'User',
    role: 'user',
  },
  premiumUser: {
    username: 'premium@example.com',
    password: 'PremiumPassword123!',
    firstName: 'Premium',
    lastName: 'User',
    role: 'premium',
  },
  inactiveUser: {
    username: 'inactive@example.com',
    password: 'InactivePassword123!',
    firstName: 'Inactive',
    lastName: 'User',
    role: 'user',
    status: 'inactive',
  },
};

/**
 * Invalid credentials for negative testing
 */
export const invalidCredentials = {
  emptyUsername: {
    username: '',
    password: 'SomePassword123!',
  },
  emptyPassword: {
    username: 'user@example.com',
    password: '',
  },
  invalidEmail: {
    username: 'notanemail',
    password: 'SomePassword123!',
  },
  wrongPassword: {
    username: 'user@example.com',
    password: 'WrongPassword123!',
  },
  nonexistentUser: {
    username: 'nonexistent@example.com',
    password: 'SomePassword123!',
  },
};
