import React, { useState, useEffect } from 'react';
import { announcementService } from '../services/announcementService';

const Announcements = ({ showAll = false }) => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    try {
      setLoading(true);
      const data = await announcementService.getAllAnnouncements();
      setAnnouncements(showAll ? data : data.slice(0, 5));
    } catch (error) {
      console.error('Error loading announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {announcements.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No announcements available
        </div>
      ) : (
        announcements.map((announcement) => (
          <div
            key={announcement.id}
            className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary-500"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {announcement.title}
            </h3>
            <p className="text-gray-600 mb-3">{announcement.content}</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>By {announcement.author}</span>
              <span>
                {new Date(announcement.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Announcements;
