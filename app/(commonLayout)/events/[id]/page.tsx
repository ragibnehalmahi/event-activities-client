'use client';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../lib/AuthContext';
import api from '../../../lib/axios';

export default function EventDetails({ params }: { params: { id: string } }) {
  const { user } = useAuth();
  const router = useRouter();

  const handleJoin = async () => {
    if (!user) return alert('Please login to join events');
    try {
      await api.post(`/events/${params.id}/join`, { userId: user.id });
      alert('Successfully joined the event!');
    } catch {
      alert('Failed to join event');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black py-20 px-6 lg:px-24">
      <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-zinc-800">
        <div className="h-64 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
          <h1 className="text-5xl font-black text-white px-6 text-center shadow-sm">Event Details</h1>
        </div>
        <div className="p-8 md:p-12 bg-white dark:bg-zinc-950">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8">
            <div>
              <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-full text-sm font-semibold mb-4 inline-block">Activity</span>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Join us for this amazing event!</h2>
              <p className="text-gray-500 text-lg">Detailed description of what we are going to do.</p>
            </div>
            <div className="bg-gray-50 dark:bg-zinc-900 p-6 rounded-2xl min-w-[200px] text-center border border-gray-100 dark:border-zinc-800">
              <div className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-1">Fee</div>
              <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mb-4">$25.00</div>
              <button onClick={handleJoin} className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition">RSVP Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
