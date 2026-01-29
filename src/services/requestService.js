// Mock service request service

let mockRequests = [
  {
    id: 1,
    residentId: 1,
    residentName: 'Juan Dela Cruz',
    type: 'barangay_clearance',
    title: 'Barangay Clearance Request',
    description: 'Need barangay clearance for job application',
    status: 'pending',
    createdAt: '2026-01-25T10:00:00Z',
    updatedAt: '2026-01-25T10:00:00Z'
  },
  {
    id: 2,
    residentId: 1,
    residentName: 'Juan Dela Cruz',
    type: 'complaint',
    title: 'Street Light Issue',
    description: 'Street light on Main Street is not working',
    status: 'approved',
    createdAt: '2026-01-24T14:30:00Z',
    updatedAt: '2026-01-26T09:15:00Z'
  },
  {
    id: 3,
    residentId: 1,
    residentName: 'Juan Dela Cruz',
    type: 'maintenance',
    title: 'Garbage Collection Request',
    description: 'Garbage bins are overflowing in our area',
    status: 'in_progress',
    createdAt: '2026-01-23T08:00:00Z',
    updatedAt: '2026-01-27T11:20:00Z'
  }
];

export const requestService = {
  getAllRequests: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...mockRequests]);
      }, 300);
    });
  },

  getRequestsByResident: (residentId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const requests = mockRequests.filter(r => r.residentId === residentId);
        resolve([...requests]);
      }, 300);
    });
  },

  createRequest: (requestData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newRequest = {
          id: mockRequests.length + 1,
          ...requestData,
          status: 'pending',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        mockRequests.push(newRequest);
        resolve(newRequest);
      }, 300);
    });
  },

  updateRequestStatus: (requestId, status) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const request = mockRequests.find(r => r.id === requestId);
        if (request) {
          request.status = status;
          request.updatedAt = new Date().toISOString();
          resolve(request);
        } else {
          reject(new Error('Request not found'));
        }
      }, 300);
    });
  },

  deleteRequest: (requestId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        mockRequests = mockRequests.filter(r => r.id !== requestId);
        resolve(true);
      }, 300);
    });
  }
};
