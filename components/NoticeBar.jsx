'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function NoticeBar() {
  const [notice, setNotice] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    fetchNotice();
  }, []);

  const fetchNotice = async () => {
    try {
      const response = await fetch('/api/settings');
      if (response.ok) {
        const settings = await response.json();
        setNotice(settings.notice_text || '');
      }
    } catch (error) {
      console.error('Error fetching notice:', error);
    }
  };

  if (!notice || !isVisible) return null;

  return (
    <div className="bg-blue-600 text-white px-4 py-2 relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex-1 overflow-hidden">
          <div className="animate-scroll whitespace-nowrap">
            <span className="inline-block px-4">{notice}</span>
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="ml-4 text-white hover:text-gray-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </div>
  );
}