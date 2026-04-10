"use client";

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Donation() {
  const [frequency, setFrequency] = useState('one-time');
  const [amount, setAmount] = useState('1250');
  const [customAmount, setCustomAmount] = useState('');
  
  // Payment states
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Card specific local states (pre-filled with standard PayMongo test details!)
  const [cardNumber, setCardNumber] = useState('4343 4343 4343 4345');
  const [cardExpiry, setCardExpiry] = useState('12 / 25');
  const [cardCvc, setCardCvc] = useState('123');
  const [cardName, setCardName] = useState('John Doe');

  useEffect(() => {
    // Check if user just returned successfully from PayMongo checkout/3DS
    if (typeof window !== 'undefined' && window.location.search.includes('success=true')) {
      setIsSuccess(true);
      window.history.replaceState(null, '', '/donation');
    }
  }, []);

  const handleAmountSelect = (val: string) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setAmount('custom');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const finalAmount = amount === 'custom' ? customAmount : amount;
    
    try {
      if (paymentMethod === 'card') {
        // Direct Card Processing
        const [expMonth, expYear] = cardExpiry.split('/').map(v => v.trim());
        
        const response = await fetch('/api/card-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: finalAmount,
            name: cardName,
            cardNumber: cardNumber,
            expMonth: expMonth,
            expYear: expYear,
            cvc: cardCvc
          })
        });

        const data = await response.json();

        if (response.ok && data.success) {
          setIsSuccess(true); // Processed seamlessly directly!
          setIsSubmitting(false);
        } else if (response.ok && data.checkoutUrl) {
          window.location.href = data.checkoutUrl; // 3DS processing redirect
        } else {
          alert(data.error || 'Payment failed. Please verify your test card details.');
          setIsSubmitting(false);
        }
      } else {
         // Standard QR Code processing flow via existing checkout
        const response = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: finalAmount,
            paymentMethod: paymentMethod,
            name: 'Generous Donor'
          })
        });

        const data = await response.json();

        if (response.ok && data.checkoutUrl) {
          window.location.href = data.checkoutUrl;
        } else {
          alert(data.error || 'Payment failed to initiate.');
          setIsSubmitting(false);
        }
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Network error communicating with server.');
      setIsSubmitting(false);
    }
  };

  const rawAmount = amount === 'custom' && customAmount ? customAmount : (amount !== 'custom' ? amount : '0');
  const displayAmount = rawAmount ? Number(rawAmount).toLocaleString() : '0';

  return (
    <div style={{ backgroundColor: '#fdfaf7', minHeight: '100vh', paddingBottom: '4rem' }}>
      <div className="container" style={{ paddingTop: '2rem' }}>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          
          {/* Left Column - Content */}
          <div className="animate-fade-in">
            <h1 className="heading-lg" style={{ marginBottom: '1rem' }}>
              Small Paws, <br/><span className="text-italic-accent">Big Impact.</span>
            </h1>
            <p className="text-muted" style={{ fontSize: '1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
              Your contribution provides medical care, nutrition, and a safe sanctuary for animals waiting for their forever homes. Join our mission of unconditional love.
            </p>
            
            <div className="flex items-center gap-3" style={{ marginBottom: '3rem' }}>
              <div style={{ display: 'flex' }}>
                 <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: '#ffc107', border: '2px solid white', zIndex: 3, position: 'relative' }}></div>
                 <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: '#4caf50', border: '2px solid white', marginLeft: '-0.75rem', zIndex: 2, position: 'relative' }}></div>
                 <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: '#f44336', border: '2px solid white', marginLeft: '-0.75rem', zIndex: 1, position: 'relative' }}></div>
               </div>
              <div style={{ fontSize: '0.875rem', color: '#2e7d32', fontWeight: 500 }}>
                Joined by 2,400+ Sanctuary Guardians
              </div>
            </div>

            {/* Donation Form Container */}
            <div className="card" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
              <h2 className="heading-sm" style={{ marginBottom: '1.5rem' }}>Choose Your Gift</h2>
              
              {/* Frequency Toggle */}
              <div style={{ display: 'flex', background: 'var(--surface-alt)', borderRadius: '9999px', padding: '0.25rem', marginBottom: '2rem' }}>
                <button 
                  onClick={() => setFrequency('one-time')}
                  style={{ flex: 1, textAlign: 'center', padding: '0.5rem', borderRadius: '9999px', border: 'none', background: frequency === 'one-time' ? 'white' : 'transparent', color: frequency === 'one-time' ? 'var(--primary)' : 'var(--text-muted)', fontWeight: 600, boxShadow: frequency === 'one-time' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none', cursor: 'pointer', transition: 'all 0.2s' }}>
                  One-time
                </button>
                <button 
                  onClick={() => setFrequency('monthly')}
                  style={{ flex: 1, textAlign: 'center', padding: '0.5rem', borderRadius: '9999px', border: 'none', background: frequency === 'monthly' ? 'white' : 'transparent', color: frequency === 'monthly' ? 'var(--primary)' : 'var(--text-muted)', fontWeight: 600, boxShadow: frequency === 'monthly' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none', cursor: 'pointer', transition: 'all 0.2s' }}>
                  Monthly
                </button>
              </div>

              {/* Amount Cards Grid */}
              <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ position: 'relative' }}>
                  <input type="radio" name="amount" id="amt-500" className="radio-card-input" checked={amount === '500'} onChange={() => handleAmountSelect('500')} />
                  <label htmlFor="amt-500" className="radio-card-label" style={{ padding: '1rem 0' }}>
                    <div className="amount">₱500</div>
                    <div className="desc" style={{ fontSize: '0.65rem' }}>5 Nutritious<br/>Meals</div>
                  </label>
                </div>
                <div style={{ position: 'relative' }}>
                  <input type="radio" name="amount" id="amt-1250" className="radio-card-input" checked={amount === '1250'} onChange={() => handleAmountSelect('1250')} />
                  <label htmlFor="amt-1250" className="radio-card-label" style={{ padding: '1rem 0' }}>
                    <div className="amount">₱1,250</div>
                    <div className="desc" style={{ fontSize: '0.65rem' }}>Vet Checkup</div>
                  </label>
                </div>
                <div style={{ position: 'relative' }}>
                  <input type="radio" name="amount" id="amt-2500" className="radio-card-input" checked={amount === '2500'} onChange={() => handleAmountSelect('2500')} />
                  <label htmlFor="amt-2500" className="radio-card-label" style={{ padding: '1rem 0' }}>
                    <div className="amount">₱2,500</div>
                    <div className="desc" style={{ fontSize: '0.65rem' }}>Safe Haven Kit</div>
                  </label>
                </div>
              </div>
              
              {/* Custom Amount */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Or enter a custom amount</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontWeight: 600, color: 'var(--text-muted)' }}>₱</span>
                  <input 
                    type="number" 
                    className="input" 
                    placeholder="0.00" 
                    value={customAmount}
                    onChange={handleCustomAmountChange}
                    style={{ paddingLeft: '2rem', background: 'var(--surface-alt)', border: amount === 'custom' ? '2px solid var(--primary)' : '1px solid var(--border)' }} 
                  />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <input type="checkbox" id="honor" style={{ width: '1.25rem', height: '1.25rem', borderRadius: '4px', accentColor: 'var(--primary)' }} />
                <label htmlFor="honor" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Donate in Honor of a Pet</label>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Wall of Love Message</label>
                <textarea className="textarea" placeholder="Add a message to the digital sanctuary..." style={{ minHeight: '80px', background: 'var(--surface-alt)', border: 'none' }}></textarea>
              </div>
            </div>

            {/* Payment Section */}
            <div className="card" style={{ padding: '2.5rem' }}>
              <h2 className="heading-sm" style={{ marginBottom: '1.5rem' }}>Secure Payment</h2>
              
              {isSuccess ? (
                <div className="animate-fade-in" style={{ padding: '2rem', textAlign: 'center', background: '#e8ebe5', borderRadius: '1rem', color: '#176536' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                  <h3 className="heading-sm" style={{ marginBottom: '0.5rem' }}>Thank You!</h3>
                  <p>Your donation has been deeply appreciated. You are officially a sanctuary hero!</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="btn " 
                    style={{ marginTop: '1.5rem', background: '#2d6a4f', color: 'white' }}
                  >
                    Make Another Donation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: '1.5rem', background: '#f5f7fa', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid var(--border)' }}>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem', color: '#1a1f71', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Donation Amount</label>
                    <div style={{ position: 'relative' }}>
                      <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontWeight: 700, fontSize: '1.25rem', color: '#1a1f71' }}>₱</span>
                      <input 
                        type="number" 
                        className="input" 
                        placeholder="0.00" 
                        required
                        value={amount === 'custom' ? customAmount : amount}
                        onChange={(e) => {
                          setAmount('custom');
                          setCustomAmount(e.target.value);
                        }}
                        style={{ paddingLeft: '2.5rem', background: 'white', border: '2px solid var(--primary)', fontSize: '1.25rem', fontWeight: 700, color: '#1a1f71', height: '3.5rem' }} 
                      />
                    </div>
                  </div>

                  <div className="flex gap-4" style={{ marginBottom: '1.5rem' }}>
                    <button 
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      style={{ flex: 1, padding: '1rem', border: paymentMethod === 'card' ? '2px solid var(--primary)' : '1px solid var(--border)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', fontWeight: 600, background: paymentMethod === 'card' ? '#fdfaf7' : 'white', color: paymentMethod === 'card' ? 'var(--primary)' : 'inherit', cursor: 'pointer', transition: 'all 0.2s', boxShadow: paymentMethod === 'card' ? '0 4px 12px rgba(155,90,25,0.1)' : 'none' }}>
                      <span style={{ color: paymentMethod === 'card' ? 'var(--primary)' : '#1a1f71' }}>💳</span> Card
                    </button>
                    <button 
                      type="button"
                      onClick={() => setPaymentMethod('qrcode')}
                      style={{ flex: 1, padding: '1rem', border: paymentMethod === 'qrcode' ? '2px solid #0052FF' : '1px solid var(--border)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', fontWeight: 600, background: paymentMethod === 'qrcode' ? '#E1F0FF' : 'white', color: paymentMethod === 'qrcode' ? '#0052FF' : '#555', cursor: 'pointer', transition: 'all 0.2s', boxShadow: paymentMethod === 'qrcode' ? '0 4px 12px rgba(0,82,255,0.2)' : 'none' }}>
                      <span style={{ color: paymentMethod === 'qrcode' ? '#0052FF' : 'inherit' }}>📱</span> QR Code
                    </button>
                  </div>

                  {paymentMethod === 'card' && (
                    <div style={{ marginBottom: '1.5rem', animation: 'fadeIn 0.3s' }}>
                      <div style={{ marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Card Information</label>
                          <a href="https://developers.paymongo.com/docs/testing" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.75rem', color: '#0052FF', textDecoration: 'underline' }}>
                            View PayMongo Test Cards
                          </a>
                        </div>
                        <input type="text" className="input" placeholder="Card number" required value={cardNumber} onChange={e => setCardNumber(e.target.value)} style={{ marginBottom: '0.5rem', fontFamily: 'monospace' }} />
                        <div className="flex gap-2">
                          <input type="text" className="input" placeholder="MM / YY" required value={cardExpiry} onChange={e => setCardExpiry(e.target.value)} style={{ flex: 1, fontFamily: 'monospace' }} />
                          <input type="text" className="input" placeholder="CVC" required value={cardCvc} onChange={e => setCardCvc(e.target.value)} style={{ width: '100px', fontFamily: 'monospace' }} />
                        </div>
                      </div>
                      <div>
                         <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Name on Card</label>
                         <input type="text" className="input" placeholder="Full name" required value={cardName} onChange={e => setCardName(e.target.value)} />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'qrcode' && (
                    <div style={{ padding: '1.5rem', background: '#f5f7fa', borderRadius: '0.75rem', marginBottom: '1.5rem', textAlign: 'center', color: '#0052FF', animation: 'fadeIn 0.3s', border: '1px solid #e1e8ed' }}>
                      <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '0.5rem' }}>🛡️</span>
                      You will be securely redirected to PayMongo to scan a QR code via GCash, Maya, or any InstaPay provider.
                    </div>
                  )}

                  <div style={{ background: 'var(--surface-alt)', display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>🔒</span>
                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Encrypted Transaction</div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Your connection is secured by PayMongo.</div>
                    </div>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={isSubmitting || rawAmount === '0' || rawAmount === ''}
                    className="btn btn-primary" 
                    style={{ width: '100%', padding: '1.25rem', fontSize: '1.125rem', opacity: (isSubmitting || rawAmount === '0' || rawAmount === '') ? 0.7 : 1, cursor: (isSubmitting || rawAmount === '0' || rawAmount === '') ? 'not-allowed' : 'pointer' }}>
                    {isSubmitting ? 'Processing Payment...' : 'Complete Donation'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column - Images and Impact */}
          <div className="animate-fade-in delay-200" style={{ position: 'sticky', top: '2rem' }}>
            <div style={{ position: 'relative', width: '100%', paddingBottom: '120%', borderRadius: '2rem', overflow: 'hidden', marginBottom: '2rem', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
              <Image 
                src="/images/donation_hero_puppy_1775815048836.png" 
                alt="Golden retriever puppy" 
                fill 
                style={{ objectFit: 'cover' }}
                priority
              />
              <div className="card" style={{ position: 'absolute', bottom: '1.5rem', left: '1.5rem', right: '1.5rem', padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--primary)', fontWeight: 700 }}>📈 Goal Reached</span>
                </div>
                <div style={{ height: '6px', background: 'var(--surface-alt)', borderRadius: '3px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                  <div style={{ height: '100%', width: '85%', background: 'var(--primary)' }}></div>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>85% of monthly goal reached for the new kitten wing!</div>
              </div>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
              <h3 className="heading-sm" style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Your Impact Story</h3>
              <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                  <div className="badge badge-green" style={{ display: 'flex', flexShrink: 0, width: '2.5rem', height: '2.5rem', borderRadius: '50%', justifyContent: 'center' }}>🍴</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Nourishment</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>High-quality protein and specialized diets for recovering rescues.</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="badge badge-green" style={{ display: 'flex', flexShrink: 0, width: '2.5rem', height: '2.5rem', borderRadius: '50%', justifyContent: 'center' }}>🏥</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Medical Care</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Emergency surgeries, daily medication, and preventative vaccinations.</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="badge badge-green" style={{ display: 'flex', flexShrink: 0, width: '2.5rem', height: '2.5rem', borderRadius: '50%', justifyContent: 'center' }}>🏠</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Sanctuary Comfort</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Temperature-controlled bedding, stimulating play areas, and love.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card" style={{ background: '#e8ebe5', border: 'none', padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#2d6a4f', fontWeight: 600 }}>
                <span>✓</span> Transparency First
              </div>
              <p style={{ fontSize: '0.75rem', color: '#4a5d4e', lineHeight: 1.6, marginBottom: '1rem' }}>
                PetConnect Digital Sanctuary is a registered 501(c)(3) non-profit. <strong>100%</strong> of your donation (minus payment processing fees) goes directly to animal welfare.
              </p>
              <div className="flex gap-2">
                {/* badges placeholder */}
                <div style={{ height: '20px', width: '40px', background: 'rgba(255,255,255,0.7)', borderRadius: '4px' }}></div>
                <div style={{ height: '20px', width: '40px', background: 'rgba(255,255,255,0.7)', borderRadius: '4px' }}></div>
                <div style={{ height: '20px', width: '40px', background: 'rgba(255,255,255,0.7)', borderRadius: '4px' }}></div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
