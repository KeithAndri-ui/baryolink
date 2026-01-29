// Mock announcement service

let mockAnnouncements = [
  {
    id: 1,
    title: 'Community Clean-up Day',
    content: 'Join us this Saturday for our monthly community clean-up day. Meet at the barangay hall at 7 AM.',
    author: 'Admin User',
    createdAt: '2026-01-28T09:00:00Z',
    updatedAt: '2026-01-28T09:00:00Z'
  },
  {
    id: 2,
    title: 'New Health Center Hours',
    content: 'The barangay health center will now be open from 8 AM to 5 PM, Monday to Friday.',
    author: 'Admin User',
    createdAt: '2026-01-27T14:30:00Z',
    updatedAt: '2026-01-27T14:30:00Z'
  },
  {
    id: 3,
    title: 'Water Interruption Notice',
    content: 'There will be a scheduled water interruption on January 30, 2026 from 9 AM to 3 PM for maintenance work.',
    author: 'Admin User',
    createdAt: '2026-01-26T10:00:00Z',
    updatedAt: '2026-01-26T10:00:00Z'
  }
];

export const announcementService = {
  getAllAnnouncements: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...mockAnnouncements].sort((a, b) => 
          new Date(b.createdAt) - new Date(a.createdAt)
        ));
      }, 300);
    });
  },

  createAnnouncement: (announcementData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newAnnouncement = {
          id: mockAnnouncements.length + 1,
          ...announcementData,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        mockAnnouncements.push(newAnnouncement);
        resolve(newAnnouncement);
      }, 300);
    });
  },

  updateAnnouncement: (announcementId, announcementData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const announcement = mockAnnouncements.find(a => a.id === announcementId);
        if (announcement) {
          Object.assign(announcement, announcementData, {
            updatedAt: new Date().toISOString()
          });
          resolve(announcement);
        } else {
          reject(new Error('Announcement not found'));
        }
      }, 300);
    });
  },

  deleteAnnouncement: (announcementId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        mockAnnouncements = mockAnnouncements.filter(a => a.id !== announcementId);
        resolve(true);
      }, 300);
    });
  }
};
