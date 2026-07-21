'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../lib/axios';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', { email, password, name });
      alert('Registration successful! Please login.');
      router.push('/login');
    } catch (error) {
      alert('Registration failed.');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-zinc-900">
      <form onSubmit={handleRegister} className="flex flex-col gap-5 p-8 bg-white dark:bg-black rounded-lg shadow-xl w-full max-w-md border border-gray-100 dark:border-zinc-800">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-2">Create Account</h2>
        <input 
          className="p-3 border border-gray-300 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-transparent text-gray-800 dark:text-gray-100" 
          type="text" 
          placeholder="Full Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <input 
          className="p-3 border border-gray-300 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-transparent text-gray-800 dark:text-gray-100" 
          type="email" 
          placeholder="Email Address" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          className="p-3 border border-gray-300 dark:border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-transparent text-gray-800 dark:text-gray-100" 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button className="p-3 mt-4 font-semibold bg-green-600 text-white rounded-md hover:bg-green-700 transition duration-200" type="submit">
          Sign Up
        </button>
      </form>
    </div>
  );
}
