'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Eye } from 'lucide-react';
import AccountLayout from '@/components/AccountLayout';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState, FormEvent } from 'react';
import { TbEyeClosed } from 'react-icons/tb';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.min.css';
import { saveTokenToCookies } from '@/lib/cookies';

// Keep sign-in disabled until the authentication service is opened to the public.
const loginEnabled = false;
const LoginPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ general?: string }>({});
  const router = useRouter();

  const url = process.env.NEXT_PUBLIC_API_URL;

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!loginEnabled) return;
    setLoading(true);
    setErrors({});

    try {
      const response = await fetch(`${url}/api/auth/signin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed. Please try again.');
      }

      if (data.access_token) {
        saveTokenToCookies('token', data.access_token);
        toast.success('Logged in successfully!');
        router.push('/dashboard');
      } else {
        throw new Error('Invalid login response: Missing access token');
      }
    } catch (error: unknown) {
      console.error('Login Error:', error);
      setErrors({
        general: error instanceof Error ? error.message : 'An error occurred',
      });
      toast.error(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AccountLayout>
        <form
          onSubmit={handleLogin}
          className="space-y-5"
        >
          <div className="space-y-2">
            <svg viewBox="0 0 92 22" aria-hidden="true" className="mb-4 w-24 text-purple-700 dark:text-purple-300" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 11h23l10-9h26l10 9h21M24 11l10 9h26l10-9"/><circle cx="47" cy="11" r="5" fill="currentColor"/></svg>
            <h1 className="text-3xl font-bold dark:text-foreground">
              Welcome back!
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {loginEnabled ? "Don't have an account? " : "Login is temporarily unavailable. "}
              <Link
                href="/register"
                className="text-[#800080] dark:text-purple-300 font-bold underline"
              >
                View account types
              </Link>
            </p>
          </div>

          {/* Email */}
          <Input
            id="email" disabled={!loginEnabled}
            placeholder="Please enter your email"
            className="bg-gray-100 rounded-[15px] px-6 py-8 border-0 font-semibold text-slate-900"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password Input */}
          <div className="relative">
            <Input
              id="password" disabled={!loginEnabled}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Please enter your password"
              className="bg-gray-100 rounded-[15px] px-6 py-8 border-0 font-semibold text-slate-900"
            />
            {!loginEnabled ? null : showPassword ? (
              <Eye
                size={22}
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer absolute right-4 top-1/2 transform -translate-y-1/2"
              />
            ) : (
              <TbEyeClosed
                size={22}
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer absolute right-4 top-1/2 transform -translate-y-1/2"
              />
            )}
          </div>

          {errors.general && <p className="text-red-500">{errors.general}</p>}

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!loginEnabled || loading}
            className="w-full bg-[#800080] hover:bg-[#bb48bb] text-white py-8 rounded-[15px]"
          >
            {loading ? 'Logging in...' : 'Login'}
          </Button>

          <p className="text-sm dark:text-gray-400">
            Forgot password?{' '}
            <Link
              href="/forgot-password"
              className="text-[#800080] dark:text-purple-300 font-bold underline"
            >
              Recover password
            </Link>
          </p>
        </form>
    </AccountLayout>
  );
};

export default LoginPage;
