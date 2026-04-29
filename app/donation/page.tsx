'use client';

import { useState } from 'react';
import Image from 'next/image';
import { supabase } from '@/lib/supabase';

export default function DonationPage() {
  const [amount, setAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [cause, setCause] = useState<string>('greatest-need');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'error', text: string } | null>(null);
  const [showThankYou, setShowThankYou] = useState<boolean>(false);

  const handleDonation = async () => {
    if (!donorName || !donorEmail) {
      setMessage({ type: 'error', text: 'Please enter your name and email.' });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const { error } = await supabase
        .from('donations')
        .insert([
          { 
            name: donorName, 
            email: donorEmail, 
            amount: amount, 
            cause: cause,
            status: 'Completed'
          }
        ]);

      if (error) throw error;

      setShowThankYou(true);
      setDonorName('');
      setDonorEmail('');
      setCustomAmount('');
    } catch (error: any) {
      console.error('Full Donation Error:', error);
      const errorMessage = error.message || 'Unknown Error';
      setMessage({ 
        type: 'error', 
        text: `Error: ${errorMessage}. Please check if the "donations" table exists in your Supabase SQL Editor.` 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#fdfaf7', minHeight: '100vh', paddingBottom: '4rem', position: 'relative' }}>
      
      {/* Thank You Popup Modal */}
      {showThankYou && (
        <div style={{ 
          position: 'fixed', 
          inset: 0, 
          backgroundColor: 'rgba(0, 109, 119, 0.4)', 
          backdropFilter: 'blur(8px)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          zIndex: 1000,
          padding: '2rem',
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '2.5rem', 
            padding: '4rem 3rem', 
            maxWidth: '500px', 
            width: '100%', 
            textAlign: 'center',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            transform: 'translateY(0)',
            animation: 'slideUp 0.4s ease-out'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🐾❤️</div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 800, color: '#006d77', marginBottom: '1rem', lineHeight: 1.1 }}>
              Generosity <br />Accomplished!
            </h2>
            <p style={{ color: '#64748b', fontSize: '1.125rem', lineHeight: 1.6, marginBottom: '2.5rem' }}>
              Your contribution isn't just money—it's food, medicine, and hope. A dog is wagging its tail right now because of you.
            </p>
            <button 
              onClick={() => setShowThankYou(false)}
              className="btn" 
              style={{ 
                backgroundColor: '#9b4a2e', 
                color: 'white', 
                padding: '1.25rem 3rem',
                fontSize: '1.125rem',
                fontWeight: 700,
                borderRadius: '9999px',
                width: '100%',
                boxShadow: '0 10px 20px rgba(155, 74, 46, 0.2)',
                cursor: 'pointer'
              }}
            >
              Back to Sanctuary
            </button>
          </div>
        </div>
      )}
      {/* 2-Column Hero Section */}
      <section className="container" style={{ paddingTop: '5rem', paddingBottom: '4rem' }}>
        <div className="flex" style={{ gap: '4rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          
          {/* Left Side */}
          <div style={{ flex: '1 1 450px', paddingTop: '2rem' }}>
            <span className="badge" style={{ backgroundColor: '#ffe082', color: '#b26500', marginBottom: '1.5rem', fontWeight: 700, padding: '0.4rem 1rem' }}>
              ⚡ DOUBLE YOUR IMPACT
            </span>
            <h1 style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: '4rem', 
              fontWeight: 800, 
              lineHeight: 1.1, 
              letterSpacing: '-0.02em',
              color: 'var(--foreground)',
              marginBottom: '1.5rem'
            }}>
              Small acts, <span style={{ color: '#006d77', fontStyle: 'italic' }}>tail-<br />wagging</span> results.
            </h1>
            <p className="text-muted" style={{ fontSize: '1.125rem', lineHeight: 1.6, marginBottom: '2.5rem', maxWidth: '400px' }}>
              Your contribution provides medical care, nutrition, and safe shelter for animals awaiting their forever homes. 100% of public donations go directly to our rescues.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex' }}>
                 <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: '#eee', border: '2px solid white', zIndex: 3, position: 'relative', overflow: 'hidden' }}>
                    <Image src="/images/login_dog.png" alt="Dog Avatar" fill style={{ objectFit: 'cover' }} />
                 </div>
                 <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: '#ddd', border: '2px solid white', marginLeft: '-1rem', zIndex: 2, position: 'relative', overflow: 'hidden' }}>
                    <Image src="/images/login_cat.png" alt="Cat Avatar" fill style={{ objectFit: 'cover' }} />
                 </div>
                 <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: '#ccc', border: '2px solid white', marginLeft: '-1rem', zIndex: 1, position: 'relative', overflow: 'hidden' }}>
                    <Image src="/images/home_cat_barnaby_1775815092551.png" alt="Avatar" fill style={{ objectFit: 'cover' }} />
                 </div>
              </div>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--foreground)' }}>
                Joined by 4,685+ recent donors
              </div>
            </div>
          </div>

          {/* Right Side: Form Card */}
          <div style={{ flex: '1 1 450px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ 
              backgroundColor: 'white', 
              borderRadius: '2rem', 
              padding: '3rem 2.5rem', 
              width: '100%', 
              maxWidth: '500px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0,0,0,0.02)'
            }}>
              
              {/* Select Amount */}
              <div style={{ marginBottom: '2rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '1rem' }}>
                  SELECT AMOUNT
                </span>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                  {[1250, 2500, 5000].map((val) => (
                    <button 
                      key={val}
                      onClick={() => { setAmount(val); setCustomAmount(''); }}
                      className="btn"
                      style={{ 
                        flex: 1, 
                        border: amount === val ? 'none' : '1px solid var(--border)', 
                        backgroundColor: amount === val ? '#006d77' : '#f9f9f9', 
                        color: amount === val ? 'white' : 'var(--foreground)',
                        borderRadius: '0.75rem', 
                        padding: '1rem',
                        fontSize: '1rem'
                      }}
                    >
                      ₱{(val).toLocaleString()}
                    </button>
                  ))}
                </div>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>₱</span>
                  <input 
                    type="number" 
                    placeholder="Custom Amount" 
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      if (e.target.value) setAmount(Number(e.target.value));
                    }}
                    className="input"
                    style={{ backgroundColor: '#f5f5f5', border: 'none', paddingLeft: '2.5rem', borderRadius: '0.75rem' }}
                  />
                </div>
              </div>

              {/* Donor Info */}
              <div style={{ marginBottom: '2rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '1rem' }}>
                  YOUR INFORMATION
                </span>
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="input"
                  style={{ backgroundColor: '#f5f5f5', border: 'none', borderRadius: '0.75rem', marginBottom: '1rem' }}
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="input"
                  style={{ backgroundColor: '#f5f5f5', border: 'none', borderRadius: '0.75rem' }}
                />
              </div>

              {/* Choose Your Cause */}
              <div style={{ marginBottom: '2rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '1rem' }}>
                  CHOOSE YOUR CAUSE
                </span>
                
                <label style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  gap: '1rem', 
                  padding: '1.25rem', 
                  backgroundColor: cause === 'greatest-need' ? 'white' : '#f9f9f9',
                  border: cause === 'greatest-need' ? '2px solid #006d77' : '1px solid var(--border)',
                  borderRadius: '1rem',
                  marginBottom: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}>
                  <div style={{ position: 'relative', top: '2px' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: cause === 'greatest-need' ? '6px solid #006d77' : '2px solid #ccc', backgroundColor: 'white' }}></div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.925rem', color: 'var(--foreground)', marginBottom: '0.25rem' }}>Greatest Need</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Funds range directly to where needed most.</div>
                  </div>
                  <input type="radio" checked={cause === 'greatest-need'} onChange={() => setCause('greatest-need')} style={{ display: 'none' }} />
                </label>

                <label style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  gap: '1rem', 
                  padding: '1.25rem', 
                  backgroundColor: cause === 'medical-fund' ? 'white' : '#f9f9f9',
                  border: cause === 'medical-fund' ? '2px solid #006d77' : '1px solid var(--border)',
                  borderRadius: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}>
                  <div style={{ position: 'relative', top: '2px' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: cause === 'medical-fund' ? '6px solid #006d77' : '2px solid #ccc', backgroundColor: 'white' }}></div>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.925rem', color: 'var(--foreground)', marginBottom: '0.25rem' }}>Medical Fund</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Support the sanctuary emergency care.</div>
                  </div>
                  <input type="radio" checked={cause === 'medical-fund'} onChange={() => setCause('medical-fund')} style={{ display: 'none' }} />
                </label>
              </div>

              {/* Impact Alert */}
              <div style={{ backgroundColor: '#e0f2f1', borderRadius: '1rem', padding: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#006d77', fontWeight: 800, marginBottom: '0.75rem', fontSize: '0.875rem' }}>
                  <span>⭐</span> Your ₱{(amount || 0).toLocaleString()} contribution:
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.875rem', color: '#004d55', lineHeight: 1.6 }}>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ opacity: 0.6 }}>→</span> 
                    <span>Provides {((amount || 0) / 500).toFixed(1).replace(/\.0$/, '')} weeks of nutritious meals for a stray dog.</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <span style={{ opacity: 0.6 }}>→</span> 
                    <span>Would save full medical assessment on arrival.</span>
                  </li>
                </ul>
              </div>

              {/* Submit Button */}
              {message && (
                <div style={{ 
                  padding: '1rem', 
                  borderRadius: '0.75rem', 
                  marginBottom: '1rem',
                  backgroundColor: '#fef2f2',
                  color: '#991b1b',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  textAlign: 'center'
                }}>
                  {message.text}
                </div>
              )}
              <button 
                onClick={handleDonation}
                disabled={isSubmitting}
                className="btn" 
                style={{ 
                  width: '100%', 
                  backgroundColor: '#9b4a2e', 
                  color: 'white', 
                  padding: '1.25rem',
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  borderRadius: '9999px',
                  marginBottom: '1rem',
                  boxShadow: '0 10px 20px rgba(155, 74, 46, 0.2)',
                  opacity: isSubmitting ? 0.7 : 1,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}>
                {isSubmitting ? 'Processing...' : 'Complete Donation'}
              </button>
              
              <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                By clicking Submit, you agree to our Terms
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section below */}
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
          
          <div style={{ flex: '2 1 600px', backgroundColor: '#e9e7e4', borderRadius: '1.5rem', overflow: 'hidden', position: 'relative', display: 'flex' }}>
            <div style={{ flex: 1, position: 'relative', minHeight: '300px' }}>
               <Image src="/images/impact_hero_hug_1775815028143.png" alt="Vet taking care of dog" fill style={{ objectFit: 'cover' }} />
               <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 80%)', padding: '3rem', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                 <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Total Transparency</h3>
                 <p style={{ maxWidth: '350px', lineHeight: 1.5, opacity: 0.9 }}>
                   Every penny donated goes directly to impact. See our monthly reports to track where your money goes.
                 </p>
               </div>
            </div>
          </div>

          <div style={{ flex: '1 1 300px', backgroundColor: '#006d77', borderRadius: '1.5rem', padding: '3rem', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <div style={{ width: '3rem', height: '3rem', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', fontSize: '1.25rem' }}>♥</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Monthly Hero</h3>
            <p style={{ opacity: 0.9, lineHeight: 1.5, marginBottom: '2rem' }}>
              Join 1,200 donors contributing consistent care every month.
            </p>
            <button className="btn" style={{ backgroundColor: 'white', color: '#006d77', width: '100%', borderRadius: '9999px', fontWeight: 700 }}>
              Become a Hero
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ color: '#006d77', fontSize: '1.5rem' }}>🏥</div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--foreground)' }}>Vet Care</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Directly cures common infections in dogs, emergency surgeries, and dental issues.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ color: '#006d77', fontSize: '1.5rem' }}>🏡</div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--foreground)' }}>Safe Havens</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Beds and blankets for 1/3 dogs in shelter, building our expansion sanctuaries.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ color: '#006d77', fontSize: '1.5rem' }}>🥣</div>
            <h4 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--foreground)' }}>Pure Nutrition</h4>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Specific diet for senior rescues, and secure daily meals to prevent emaciation.
            </p>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @media (max-width: 768px) {
          .flex {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
