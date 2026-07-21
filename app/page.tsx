import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black font-sans text-gray-900 dark:text-gray-100">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white py-32 px-6 lg:px-24">
        <div className="absolute inset-0 bg-black/20 bg-cover bg-center"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-indigo-400">
            Find Your Tribe.
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
            Discover local events, sports, and hobbies. Never miss out on an experience just because you don't have someone to go with.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
            <Link href="/explore" className="px-8 py-4 bg-indigo-500 hover:bg-indigo-600 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg shadow-indigo-500/30">
              Explore Events
            </Link>
            <Link href="/host/dashboard/creat-event" className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full font-semibold transition-all backdrop-blur-md">
              Become a Host
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Categories Section */}
      <section className="py-20 px-6 lg:px-24 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {['Music & Concerts', 'Sports & Fitness', 'Board Games', 'Tech Meetups'].map((cat, i) => (
            <div key={i} className="group cursor-pointer p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm border border-gray-100 dark:border-zinc-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="font-semibold text-lg">{cat}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Events */}
      <section className="py-20 px-6 lg:px-24 bg-gray-100 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold">Featured Activities Near You</h2>
            <Link href="/explore" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">View All</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 shadow-md hover:shadow-xl transition-shadow duration-300 group">
                <div className="h-48 bg-gradient-to-br from-indigo-200 to-purple-300 dark:from-zinc-800 dark:to-zinc-700 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-1 rounded">Tech Meetup</span>
                    <span className="text-gray-500 text-sm">Tomorrow</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Web3 Architecture Panel</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Join us for a massive deep dive into scaling distributed ledgers.</p>
                  <div className="flex items-center text-sm font-medium">
                    <div className="w-8 h-8 rounded-full bg-gray-200 mr-3 border-2 border-white dark:border-zinc-800"></div>
                    <span>Hosted by Alex R.</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="py-24 px-6 lg:px-24 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-16">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { tag: '01', title: 'Create a Profile', desc: 'Sign up and tell us about your hobbies, interests, and availability.' },
            { tag: '02', title: 'Find an Activity', desc: 'Browse hundreds of local events hosted by our community members.' },
            { tag: '03', title: 'Join & Meetup', desc: 'RSVP, pay any joining fees securely, and meet your new friends at the venue.' }
          ].map((step, i) => (
            <div key={i} className="relative">
              <div className="text-7xl font-black text-gray-100 dark:text-zinc-800 absolute -top-10 left-1/2 -translate-x-1/2 -z-10">{step.tag}</div>
              <h3 className="text-2xl font-bold mb-4 pt-6">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="py-20 px-6 lg:px-24 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">What Our Community Says</h2>
          <blockquote className="text-2xl italic font-light mb-8">
            "I moved to a new city and didn't know anyone. Thanks to this platform, I found a weekly hiking group and made my best friends within a month!"
          </blockquote>
          <div className="font-semibold text-lg">— Sarah J., Explorer</div>
        </div>
      </section>

      {/* 6. CTA / Footer placeholder */}
      <section className="py-24 px-6 lg:px-24 max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-4xl font-bold">Ready to step out?</h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">Join thousands of others discovering new passions today.</p>
        <Link href="/register" className="inline-block px-10 py-4 bg-black dark:bg-white text-white dark:text-black hover:scale-105 transition-transform rounded-full font-bold shadow-xl">
          Create Free Account
        </Link>
      </section>
    </div>
  );
}
