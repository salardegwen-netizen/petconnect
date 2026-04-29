'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorStatus(null);

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          fullName,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create account');
      }
      
      // Redirect to login or show success
      alert('Account created successfully! You can now log in.');
      router.push('/login');
    } catch (error: any) {
      console.error('Signup error:', error);
      let message = error.message || 'Failed to create account.';
      if (message === 'fetch failed') {
        message = 'Network Error: The signup server is not responding. Please check your internet or restart the dev server.';
      }
      setErrorStatus(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 80px)', 
      backgroundColor: '#f1f1f1', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem 1rem'
    }}>
      <div className="animate-fade-in" style={{ 
        width: '100%', 
        maxWidth: '1200px', 
        backgroundColor: 'white', 
        borderRadius: '3rem', 
        display: 'flex',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
      }}>
        {/* Left Side: Hero */}
        <div style={{ 
          flex: '1', 
          position: 'relative',
          minHeight: '700px',
          display: 'none' // Hidden on mobile
        }} className="register-hero">
          <Image 
            src="/images/register_hero.png" 
            alt="Happy dog" 
            fill 
            style={{ objectFit: 'cover' }}
          />
          <div style={{ 
            position: 'absolute', 
            inset: 0, 
            background: 'linear-gradient(to bottom, rgba(0, 96, 100, 0.6), rgba(0, 96, 100, 0.9))',
            padding: '4rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: 'white'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '4rem' }}>
                <div style={{ width: '40px', height: '40px', backgroundColor: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal-700)', fontWeight: 800 }}>🐾</div>
                <span className="logo" style={{ color: 'white' }}>PetConnect</span>
              </div>
              <h1 className="heading-lg" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                Every life deserves a story.
              </h1>
              <p style={{ fontSize: '1.125rem', opacity: 0.9, maxWidth: '450px', lineHeight: 1.6 }}>
                Join a community dedicated to sanctuary and second chances. Your journey with your new best friend starts here.
              </p>
            </div>

            <div style={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.1)', 
              backdropFilter: 'blur(10px)',
              padding: '2rem',
              borderRadius: '2rem',
              maxWidth: '450px'
            }}>
              <p style={{ fontSize: '1rem', fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                "The bond we form with these animals is the truest form of connection I've ever known."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#eee' }}></div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.05em' }}>Gwyneth Salarde</div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>FOUNDER</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div style={{ 
          flex: '1', 
          padding: '4rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          <div style={{ maxWidth: '440px', margin: '0 auto', width: '100%' }}>
            <h2 className="heading-md" style={{ marginBottom: '0.5rem', color: 'var(--foreground)' }}>
              Create Account
            </h2>
            <p className="text-muted" style={{ marginBottom: '2.5rem' }}>
              Start your journey into the PetConnect sanctuary.
            </p>

            <form onSubmit={handleSignUp}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <span className="input-icon">👤</span>
                  <input 
                    type="text" 
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name" 
                    className="input login-input" 
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Email Address</label>
                <div style={{ position: 'relative' }}>
                  <span className="input-icon">✉</span>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com" 
                    className="input login-input" 
                  />
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Password</label>
                <div style={{ position: 'relative' }}>
                  <span className="input-icon">🔒</span>
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password" 
                    className="input login-input" 
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem' }}>
                <input type="checkbox" required id="terms" style={{ width: '1.1rem', height: '1.1rem', marginTop: '0.2rem' }} />
                <label htmlFor="terms" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  By creating an account, I agree to the PetConnect <Link href="#" style={{ color: 'var(--teal-600)', fontWeight: 700 }}>Terms of Service</Link> and <Link href="#" style={{ color: 'var(--teal-600)', fontWeight: 700 }}>Privacy Policy</Link>.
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
                  fontWeight: 700,
                  borderRadius: '9999px',
                  marginBottom: '1rem',
                  opacity: isLoading ? 0.7 : 1,
                  cursor: isLoading ? 'wait' : 'pointer'
                }}>
                {isLoading ? 'Creating Account...' : 'Join the Sanctuary'}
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
                fontWeight: 500,
                textAlign: 'center'
              }}>
                {errorStatus}
              </div>
            )}

            <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Already have an account? <Link href="/login" style={{ color: 'var(--teal-700)', fontWeight: 700 }}>Log in</Link>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
