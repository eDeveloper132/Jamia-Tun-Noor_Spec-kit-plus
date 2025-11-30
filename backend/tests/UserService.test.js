const userService = require('../src/services/UserService');
const User = require('../src/models/User');
const Role = require('../src/models/Role');
const mongoose = require('mongoose');

// Mock Mongoose models
jest.mock('../src/models/User');
jest.mock('../src/models/Role');

describe('UserService', () => {
  beforeAll(async () => {
    // Connect to a mock database or handle connection if needed
    // For simplicity, we are just mocking the model functions
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  afterAll(async () => {
    // Disconnect from mock database or clean up
  });

  it('should get all users', async () => {
    const mockUsers = [
      { _id: 'user1', name: 'Test User 1', email: 'test1@example.com', role: { name: 'Student' } },
      { _id: 'user2', name: 'Test User 2', email: 'test2@example.com', role: { name: 'Teacher' } },
    ];
    User.find.mockReturnValue({
      populate: jest.fn().mockReturnThis(),
      select: jest.fn().mockResolvedValue(mockUsers),
    });

    const users = await userService.getAllUsers();
    expect(users).toEqual(mockUsers);
    expect(User.find).toHaveBeenCalledTimes(1);
  });

  it('should get a user by ID', async () => {
    const mockUser = { _id: 'user1', name: 'Test User 1', email: 'test1@example.com', role: { name: 'Student' } };
    User.findById.mockReturnValue({
      populate: jest.fn().mockReturnThis(),
      select: jest.fn().mockResolvedValue(mockUser),
    });

    const user = await userService.getUserById('user1');
    expect(user).toEqual(mockUser);
    expect(User.findById).toHaveBeenCalledWith('user1');
  });

  // Add more tests for createUser, updateUser, deleteUser
});
