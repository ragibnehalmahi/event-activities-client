'use client';
import { useState } from 'react';
import { useAuth } from '../../../lib/AuthContext';
import { useRouter } from 'next/navigation';
import api from '../../../lib/axios';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data.data.token);
      router.push('/dashboard');
    } catch (error) {
      alert('Login failed. Check your credentials.');
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-zinc-900">
      <form onSubmit={handleLogin} className="flex flex-col gap-5 p-8 bg-white dark:bg-black rounded-lg shadow-xl w-full max-w-md border border-gray-100 dark:border-zinc-800">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-2">Welcome Back</h2>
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
        <button className="p-3 mt-4 font-semibold bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200" type="submit">
          Sign In
        </button>
      </form>
    </div>
  );
}
