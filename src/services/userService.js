// Mock user service for admin user management

let mockUsers = [
  {
    id: 1,
    email: 'resident@example.com',
    name: 'Juan Dela Cruz',
    role: 'resident',
    barangay: 'Barangay 123',
    createdAt: '2026-01-01T00:00:00Z'
  },
  {
    id: 2,
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    barangay: 'Barangay 123',
    createdAt: '2026-01-01T00:00:00Z'
  },
  {
    id: 3,
    email: 'maria@example.com',
    name: 'Maria Santos',
    role: 'resident',
    barangay: 'Barangay 123',
    createdAt: '2026-01-15T00:00:00Z'
  }
];

export const userService = {
  getAllUsers: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...mockUsers]);
      }, 300);
    });
  },

  deleteUser: (userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        mockUsers = mockUsers.filter(u => u.id !== userId);
        resolve(true);
      }, 300);
    });
  },

  updateUser: (userId, userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(u => u.id === userId);
        if (user) {
          Object.assign(user, userData);
          resolve(user);
        } else {
          reject(new Error('User not found'));
        }
      }, 300);
    });
  }
};
