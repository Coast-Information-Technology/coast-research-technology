'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
// import { emailPasswordResetLink, postApiRequest } from '@/lib/apiRequest';
import { signUpSchema } from '@/lib/zodDefinition';
import { Eye, EyeOff, Lock, Mail, Phone } from 'lucide-react';
import AccountLayout from '@/components/AccountLayout';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { TbEyeClosed } from 'react-icons/tb';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.min.css';

const SignUpPage: React.FC = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    gender: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [pending, setPending] = useState(false);
  const [countdown, setCountdown] = useState(180); // 3 minutes countdown
  const [showResend, setShowResend] = useState(false);

  useEffect(() => {
    const validationResult = signUpSchema.safeParse(formData);
    if (!validationResult.success) {
      const newErrors: { [key: string]: string } = {};
      validationResult.error.errors.forEach((error) => {
        if (error.path.length > 0) {
          newErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(newErrors);
    } else {
      setErrors({});
    }
  }, [formData]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    setErrors({});

    // Validate form data using Zod schema
    const validationResult = signUpSchema.safeParse(formData);
    if (!validationResult.success) {
      const newErrors: { [key: string]: string } = {};
      validationResult.error.errors.forEach((error) => {
        if (error.path.length > 0) {
          newErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(newErrors);
      setPending(false);
      return;
    }

    try {
      const response = await fetch(
        `process.env.NEXT_PUBLIC_API_URL/api/auth/signup`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed. Please try again.');
      }

      toast.success('Account created successfully! Redirecting...');
      router.push('/dashboard'); // Redirect after successful signup
    } catch (error: unknown) {
      console.error('Signup Error:', error);
      setErrors({
        general: error instanceof Error ? error.message : 'An error occurred',
      });
      toast.error(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setPending(false);
    }
  };

  useEffect(() => {
    if (countdown > 0) {
      const timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    } else {
      setPending(false);
      setShowResend(true);
    }
  }, [countdown]);

  return (
    <AccountLayout register>
        <ToastContainer />
        <div>
          <div className="pb-6">
            <h1 className="text-2xl font-bold text-foreground">
              Create a New Account
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Already have an account?{' '}
              <span className="text-[#800080] dark:text-purple-300 font-bold underline">
                <Link href="/login">Login</Link>
              </span>
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="text-foreground">
              <div className="flex items-center">
                <Input
                  id="email"
                  name="email"
                  placeholder="Please enter your email"
                  className="bg-gray-100 rounded-[15px] px-6 py-5 border-0 font-semibold text-slate-900 w-full"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="text-foreground">
              <div className="flex items-center relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  className="bg-gray-100 rounded-[15px] px-6 py-3 border-0 font-semibold text-slate-900 w-full"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
                <span
                  className="cursor-pointer absolute right-4"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <Eye size={22} /> : <TbEyeClosed size={22} />}
                </span>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="text-foreground">
              <div className="flex items-center relative">
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm Password"
                  className="bg-gray-100 rounded-[15px] px-6 py-3 border-0 font-semibold text-slate-900 w-full"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
                <span
                  className="cursor-pointer absolute right-4"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <Eye size={22} />
                  ) : (
                    <TbEyeClosed size={22} />
                  )}
                </span>
              </div>
            </div>

            {/* Gender */}
            <div className="text-foreground pb-8">
              <div className="flex items-center">
                <select
                  id="gender"
                  name="gender"
                  className="bg-gray-100 rounded-[15px] px-6 py-3 border-0 font-semibold text-slate-900 w-full"
                  value={formData.gender}
                  onChange={handleInputChange}
                  required
                >
                  <option value="" disabled>
                    Select Gender
                  </option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="relative">
              <Button
                type="submit"
                disabled={pending && countdown > 0}
                className="w-full bg-[#800080] hover:bg-[#bb48bb] text-white py-3 rounded-[15px]"
              >
                {pending && countdown > 0
                  ? `Resend Activation Link in ${Math.floor(countdown / 60)
                      .toString()
                      .padStart(2, '0')}:${(countdown % 60)
                      .toString()
                      .padStart(2, '0')}`
                  : pending
                  ? 'Resend Activation Link'
                  : 'Sign Up'}
              </Button>
            </div>
          </form>
        </div>
    </AccountLayout>
  );
};

export default SignUpPage;
