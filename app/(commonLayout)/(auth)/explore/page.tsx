'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '../../../lib/axios';

interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  joiningFee: number;
  type: string;
}

export default function ExploreEvents() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    api.get('/events').then((res: any) => setEvents(res.data.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black py-20 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">Explore Activities</h1>
        
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <input className="flex-1 p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 focus:ring-2 focus:ring-indigo-500" placeholder="Search events by keyword..." />
          <select className="p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <option>All Categories</option>
            <option>Music</option>
            <option>Sports</option>
          </select>
          <button className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition">Search</button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {events.length > 0 ? events.map(event => (
            <div key={event.id} className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between">
               <div>
                 <h3 className="text-xl font-bold mb-2">{event.name}</h3>
                 <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{new Date(event.date).toLocaleDateString()} • {event.location}</p>
               </div>
               <div className="flex justify-between items-center mt-4 border-t border-gray-100 dark:border-zinc-800 pt-4">
                 <span className="font-bold text-indigo-600 dark:text-indigo-400">${event.joiningFee}</span>
                 <Link href={`/events/${event.id}`} className="text-sm bg-gray-100 dark:bg-zinc-800 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-zinc-700 transition">View Details</Link>
               </div>
            </div>
          )) : (
            <div className="col-span-3 text-center py-20 text-gray-500">No events found. Be the first to create one!</div>
          )}
        </div>
      </div>
    </div>
  );
}
