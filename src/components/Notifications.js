import React, { useState, useEffect } from 'react';
import { requestService } from '../services/requestService';
import { useAuth } from '../context/AuthContext';

const Notifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (user && user.role === 'resident') {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    try {
      const requests = await requestService.getRequestsByResident(user.id);
      // Create notifications for status changes
      const recentUpdates = requests
        .filter(r => {
          const updatedDate = new Date(r.updatedAt);
          const dayAgo = new Date();
          dayAgo.setDate(dayAgo.getDate() - 1);
          return updatedDate > dayAgo;
        })
        .map(r => ({
          id: r.id,
          message: `Your request "${r.title}" status has been updated to ${r.status}`,
          type: r.status,
          createdAt: r.updatedAt
        }));
      setNotifications(recentUpdates);
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  };

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4 rounded">
      <h3 className="font-semibold text-blue-800 mb-2">Recent Updates</h3>
      <div className="space-y-2">
        {notifications.map((notification) => (
          <div key={notification.id} className="text-sm text-blue-700">
            {notification.message}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
