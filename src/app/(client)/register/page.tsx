'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ShieldCheck, ArrowRight, Loader2, Bus } from 'lucide-react';

const registerSchema = z.object({
  name: z.string().min(2, 'Ім\'я має бути не менше 2 символів'),
  email: z.string().email('Некоректний Email'),
  password: z.string().min(6, 'Пароль має бути не менше 6 символів'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Паролі не співпадають',
  path: ['confirmPassword']
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  });

  const onSubmit = (data: RegisterFormValues) => {
    setIsLoading(true);
    // Simulate API registration
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      // Store in localStorage for dynamic auth integration
      localStorage.setItem('currentUser', JSON.stringify({ name: data.name, email: data.email }));
      
      // Dispatch custom event to notify Navbar
      window.dispatchEvent(new Event('authChange'));

      setTimeout(() => {
        router.push('/');
      }, 1500);
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto my-16 px-6 relative">
      <div className="absolute top-[-20%] left-[-20%] w-[300px] h-[300px] rounded-full bg-brand-blue/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[300px] h-[300px] rounded-full bg-brand-amber/5 blur-[80px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8 rounded-3xl glass-effect border border-white/5 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-[4px] bg-brand-blue" />

        <div className="flex flex-col items-center gap-2 mb-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-brand-blue flex items-center justify-center shadow-lg shadow-brand-blue/20">
            <Bus className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mt-3 font-heading">Створити акаунт</h1>
          <p className="text-xs text-text-secondary">Приєднуйтесь до преміум кооперативу пасажирів</p>
        </div>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4 text-center py-8"
          >
            <div className="w-16 h-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center shadow-lg shadow-brand-green/10">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-white">Реєстрація успішна!</h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Ласкаво просимо до «Бус, є бус». Перенаправляємо на головну сторінку...
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-secondary">Ваше ім&apos;я</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  {...register('name')}
                  placeholder="Іван Петренко"
                  className="w-full bg-white/5 border border-white/5 rounded-xl pl-11 pr-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                />
              </div>
              {errors.name && <span className="text-xs text-red-500 font-semibold">{errors.name.message}</span>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-secondary">Електронна пошта</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  {...register('email')}
                  placeholder="ivan@gmail.com"
                  className="w-full bg-white/5 border border-white/5 rounded-xl pl-11 pr-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                />
              </div>
              {errors.email && <span className="text-xs text-red-500 font-semibold">{errors.email.message}</span>}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-secondary">Пароль</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="password"
                  {...register('password')}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/5 rounded-xl pl-11 pr-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                />
              </div>
              {errors.password && <span className="text-xs text-red-500 font-semibold">{errors.password.message}</span>}
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-secondary">Підтвердження паролю</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="password"
                  {...register('confirmPassword')}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/5 rounded-xl pl-11 pr-4 py-3 text-sm font-medium text-white outline-none focus:border-brand-blue/50 transition-colors"
                />
              </div>
              {errors.confirmPassword && (
                <span className="text-xs text-red-500 font-semibold">{errors.confirmPassword.message}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/20 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Створення акаунту...
                </>
              ) : (
                <>
                  Зареєструватися
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        <div className="border-t border-white/5 mt-6 pt-6 text-center text-xs text-text-secondary">
          Вже маєте акаунт?{' '}
          <Link href="/login" className="text-brand-blue font-semibold hover:underline">
            Увійти
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
