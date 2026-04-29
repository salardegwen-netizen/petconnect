'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'donor' | 'admin'>('donor');
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorStatus(null);

    try {
      if (activeTab === 'admin') {
        // Hardcoded Admin Credentials
        if (email === 'admin@petconnect.com' && password === 'admin123') {
          router.push('/admin/dashboard');
        } else {
          setErrorStatus('Invalid admin credentials.');
        }
      } else {
        // Donor Login using Supabase Auth
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        router.push('/');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      let message = error.message || 'Failed to sign in. Please check your credentials.';
      if (message === 'Invalid login credentials') {
        message = 'Invalid login credentials. If you just created an account, please check your email for a confirmation link.';
      } else if (message.includes('Email logins are disabled')) {
        message = 'Email login is currently disabled in the Supabase project. Please enable the Email provider in your Supabase Dashboard under Authentication > Providers.';
      }
      setErrorStatus(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      backgroundColor: 'var(--login-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '2rem 1rem'
    }}>
      {/* Background Decorative Images */}
      <div style={{
        position: 'absolute',
        top: '5%',
        right: '5%',
        width: '300px',
        height: '300px',
        opacity: 0.4,
        zIndex: 0,
        pointerEvents: 'none'
      }}>
        <Image
          src="/images/login_cat.png"
          alt="Decorative cat"
          width={300}
          height={300}
          style={{ objectFit: 'contain', borderRadius: '2rem' }}
        />
      </div>
      <div style={{
        position: 'absolute',
        bottom: '5%',
        left: '5%',
        width: '300px',
        height: '300px',
        opacity: 0.4,
        zIndex: 0,
        pointerEvents: 'none'
      }}>
        <Image
          src="/images/login_dog.png"
          alt="Decorative dog"
          width={300}
          height={300}
          style={{ objectFit: 'contain', borderRadius: '2rem' }}
        />
      </div>

      {/* Login Card */}
      <div className="animate-fade-in" style={{
        width: '100%',
        maxWidth: '480px',
        backgroundColor: 'white',
        borderRadius: '2.5rem',
        padding: '3rem 2.5rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.08)',
        zIndex: 10,
        textAlign: 'center'
      }}>
        <h1 className="heading-md" style={{ color: 'var(--teal-700)', marginBottom: '0.75rem', fontSize: '2.5rem' }}>
          Welcome Back
        </h1>
        <p className="text-muted" style={{ marginBottom: '2.5rem', fontSize: '1rem', lineHeight: 1.5 }}>
          {activeTab === 'donor' 
            ? 'Every login helps tell a new story of a second chance.' 
            : 'Access the command center for the sanctuary.'}
        </p>

        {/* Tab Toggle */}
        <div style={{
          display: 'flex',
          backgroundColor: '#f1f1f1',
          borderRadius: '9999px',
          padding: '4px',
          marginBottom: '2.5rem'
        }}>
          <button
            onClick={() => { setActiveTab('donor'); setErrorStatus(null); }}
            style={{
              flex: 1,
              padding: '0.75rem',
              borderRadius: '9999px',
              border: 'none',
              backgroundColor: activeTab === 'donor' ? 'var(--teal-700)' : 'transparent',
              color: activeTab === 'donor' ? 'white' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            Donor Access
          </button>
          <button
            onClick={() => { setActiveTab('admin'); setErrorStatus(null); }}
            style={{
              flex: 1,
              padding: '0.75rem',
              borderRadius: '9999px',
              border: 'none',
              backgroundColor: activeTab === 'admin' ? 'var(--teal-700)' : 'transparent',
              color: activeTab === 'admin' ? 'white' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            Admin Portal
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label className="form-label">
              Email Address
            </label>
            <div style={{ position: 'relative' }}>
              <span className="input-icon">✉</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={activeTab === 'admin' ? "admin@petconnect.com" : "name@example.com"}
                className="input login-input"
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label className="form-label">
                Password
              </label>
            </div>
            <div style={{ position: 'relative' }}>
              <span className="input-icon">🔒</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input login-input"
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <input type="checkbox" id="remember" style={{ width: '1.1rem', height: '1.1rem', cursor: 'pointer' }} />
            <label htmlFor="remember" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
              Keep me signed in
            </label>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="btn" 
            style={{
              width: '100%',
              backgroundColor: 'var(--teal-700)',
              color: 'white',
              padding: '1.125rem',
              fontSize: '1.125rem',
              borderRadius: '9999px',
              marginBottom: '1rem',
              boxShadow: '0 4px 12px rgba(0, 96, 100, 0.2)',
              opacity: isLoading ? 0.7 : 1,
              cursor: isLoading ? 'wait' : 'pointer'
            }}
          >
            {isLoading ? 'Processing...' : 'Sign In'}
          </button>
        </form>

        {errorStatus && (
          <div style={{ 
            color: '#dc2626', 
            fontSize: '0.875rem', 
            marginBottom: '1.5rem', 
            backgroundColor: '#fee2e2', 
            padding: '0.75rem', 
            borderRadius: '0.5rem',
            fontWeight: 500
          }}>
            {errorStatus}
          </div>
        )}

        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          New to the sanctuary? <Link href="/register" style={{ color: '#9b5a19', fontWeight: 700 }}>Create an account</Link>
        </p>
      </div>

      {/* Mini Footer Links */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        display: 'flex',
        gap: '2rem',
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        fontWeight: 600
      }}>
        <Link href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>🕒 Help Center</Link>
        <Link href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>🛡 Security Policy</Link>
      </div>
    </div>
  );
}
