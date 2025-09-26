"use client"
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; 
import React from 'react'
import toast from 'react-hot-toast';

function Signup() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        username: '',
        email: '',
        password: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await axios.post('/api/users/signup', user);
            console.log(response.data);
            toast.success(response.data.message);
            router.push('/login');
        } catch (err: unknown) {
            const error = err as { message?: string };
            toast.error(error.message || 'Signup failed');
        }
    }

  return (
    <div className='signup-container flex min-h-screen flex-col min-w-screen items-center justify-center'>
      <form onSubmit={handleSubmit} action="" className='signup-form ring-1 ring-white rounded-md shadow-lg shadow-zinc-50 p-6 flex flex-col bg-black/30'>
        <div className='mt-4'>
        <label htmlFor="username">Username:</label>
        <br />
        <input
         className='signup-input px-2 py-1 mt-0.5 ring-1 ring-white rounded-md'
         onChange={(e) => setUser({ ...user, username: e.target.value })}
         type="text" 
         id="username" 
         name="username" 
         required
        />
        </div>
        <div className='mt-4' >
        <label htmlFor="email">Email:</label>
        <br />
        <input
         className='signup-input px-2 py-1 mt-0.5 ring-1 ring-white rounded-md'
         onChange={(e) => setUser({ ...user, email: e.target.value })}
         type="email"
         id="email"
         name="email"
         required
        />
        </div>
        <div className='mt-4'>
        <label htmlFor="password">Password:</label>
        <br />
        <input
         className='signup-input px-2 py-1 mt-0.5 ring-1 ring-white rounded-md'
         onChange={(e) => setUser({ ...user, password: e.target.value })}
         type="password"
         id="password"
         name="password"
         required
        />
        </div>
        <div className='text-center' >
        <button  type="submit" className='signup-button mt-4 ring-1 ring-white rounded-md text-center px-4 py-1 cursor-pointer mx-auto' >Signup</button>
        </div>
      <div className='text-center mt-8'>
        <p className='text-white'>Already have an account? <Link href="/login" className='text-blue-500'>Login</Link></p>
      </div>
      </form>
    </div>
  )
}

export default Signup