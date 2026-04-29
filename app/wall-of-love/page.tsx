"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function WallOfLove() {
  // New states for interactive filters & search & visible count
  const [activeFilter, setActiveFilter] = useState('recent'); // 'recent', 'monthly', 'large'
  const [searchKeyword, setSearchKeyword] = useState('');
  const [visibleCount, setVisibleCount] = useState(4);
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      setVisibleCount(12); // Show all remaining 
      setIsLoading(false);
    }, 800);
  };

  const donors = [
    {
      name: "Gwyneth Salarde",
      badge: "MONTHLY HERO",
      icon: "⭐",
      quote: "Seeing the progress of little Pip was all the motivation I needed. Happy to help such a wonderful sanctuary.",
      amount: "₱12,500 Donation",
      time: "2 hours ago",
      avatarBg: "#ffb74d"
    },
    {
      name: "Marcus Thorne",
      badge: "TOP DONOR",
      icon: "✨",
      quote: "Thank you for the amazing work you do for the stray cats in the neighborhood. They deserve all the love!",
      amount: "₱60,000 Donation",
      amountStyle: { background: '#a3e6b7', color: '#176536' },
      time: "5 hours ago",
      avatarBg: "#4db6ac"
    },
    {
      name: "Elena Rodriguez",
      badge: "ANGEL GIVER",
      icon: "♥",
      quote: "Supporting PetConnect has been the highlight of my year. I love seeing the monthly impact reports.",
      amount: "₱2,500 Donation",
      time: "Yesterday",
      avatarBg: "#ba68c8"
    },
    {
      name: "David Chen",
      badge: "KIND SOUL",
      icon: "🕊",
      quote: "Small contribution to a big mission. Keep up the amazing work with the dog rehabilitations.",
      amount: "₱5,000 Donation",
      time: "3 days ago",
      avatarBg: "#64b5f6"
    },
    {
      name: "Michael Chang",
      badge: "MONTHLY HERO",
      icon: "⭐",
      quote: "Pets have always been my therapeutic companions. Happy to protect them.",
      amount: "₱1,250 Donation",
      time: "3 days ago",
      avatarBg: "#4dd0e1"
    },
    {
      name: "Sophia Lewis",
      badge: "ANGEL GIVER",
      icon: "♥",
      quote: "Keep pushing forward! The stray animals on the streets need this exact kind of sanctuary.",
      amount: "₱2,500 Donation",
      time: "4 days ago",
      avatarBg: "#f06292"
    },
    {
      name: "James Williams",
      badge: "TOP DONOR",
      icon: "✨",
      quote: "Donated in absolute honor of my late Golden Retriever. I miss you buddy.",
      amount: "₱50,000 Donation",
      amountStyle: { background: '#a3e6b7', color: '#176536' },
      time: "1 week ago",
      avatarBg: "#aed581"
    },
    {
      name: "Amanda Smith",
      badge: "KIND SOUL",
      icon: "🕊",
      quote: "God bless your digital sanctuary and you guys for making this happen.",
      amount: "₱500 Donation",
      time: "1 week ago",
      avatarBg: "#ffd54f"
    }
  ];

  const filteredDonors = donors.filter(d => {
    // Top Search Bar Filter
    if (searchKeyword && !d.name.toLowerCase().includes(searchKeyword.toLowerCase())) {
      return false;
    }
    // Button Filter
    if (activeFilter === 'monthly' && d.badge !== 'MONTHLY HERO') return false;
    if (activeFilter === 'large' && d.badge !== 'TOP DONOR') return false;
    return true;
  });

  return (
    <div style={{ backgroundColor: '#fdfaf7', minHeight: '100vh', paddingBottom: '6rem' }}>
      <section className="container text-center" style={{ paddingTop: '5rem', paddingBottom: '3rem' }}>
        <div className="badge badge-green" style={{ marginBottom: '2rem' }}>
          ♥ Community Impact
        </div>
        <h1 className="heading-xl" style={{ maxWidth: '900px', margin: '0 auto 1.5rem' }}>
          Thank you for feeding our <br/>
          <span className="text-italic-accent">feline and canine</span> friends!
        </h1>
        <p className="text-muted" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          Every donation brings a wagging tail and a happy purr. Join our sanctuary's hall of fame.
        </p>
      </section>

      <section className="container" style={{ marginBottom: '3rem' }}>
        <div className="flex justify-between items-center" style={{ flexWrap: 'wrap', gap: '1rem' }}>
          <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
            <button 
              onClick={() => setActiveFilter('recent')}
              className="btn" 
              style={{ background: activeFilter === 'recent' ? '#a56029' : '#a1a59a', color: 'white', padding: '0.5rem 1.25rem', fontSize: '0.875rem', transition: 'all 0.2s', border: 'none', cursor: 'pointer' }}>
              Recent Donations
            </button>
            <button 
              onClick={() => setActiveFilter('monthly')}
              className="btn" 
              style={{ background: activeFilter === 'monthly' ? '#a56029' : '#a1a59a', color: 'white', padding: '0.5rem 1.25rem', fontSize: '0.875rem', transition: 'all 0.2s', border: 'none', cursor: 'pointer' }}>
              Monthly Heroes
            </button>
            <button 
              onClick={() => setActiveFilter('large')}
              className="btn" 
              style={{ background: activeFilter === 'large' ? '#a56029' : '#a1a59a', color: 'white', padding: '0.5rem 1.25rem', fontSize: '0.875rem', transition: 'all 0.2s', border: 'none', cursor: 'pointer' }}>
              Large Impact
            </button>
          </div>
          <div>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>🔍</span>
              <input 
                type="text" 
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="Search donors..." 
                className="input" 
                style={{ paddingLeft: '2.5rem', borderRadius: '9999px', background: 'var(--surface-alt)', border: 'none', minWidth: '300px' }} 
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        {filteredDonors.length === 0 ? (
           <div className="card text-center" style={{ padding: '4rem', color: 'var(--text-muted)' }}>
             <p>No matching donors found. Try adjusting your filters!</p>
             <button onClick={() => { setSearchKeyword(''); setActiveFilter('recent'); }} className="btn btn-outline" style={{ marginTop: '1rem' }}>Clear Filters</button>
           </div>
        ) : (
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {filteredDonors.slice(0, Math.min(3, visibleCount)).map((donor, idx) => (
              <div key={idx} className="card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%', animationDelay: `${(idx % 4) * 100}ms` }}>
                <div className="flex gap-4 items-center" style={{ marginBottom: '1.5rem' }}>
                  <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '50%', background: donor.avatarBg, border: '2px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}></div>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: '1.125rem', margin: '0 0 0.25rem' }}>{donor.name}</h3>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.05em' }}>
                      {donor.icon} {donor.badge}
                    </div>
                  </div>
                </div>
                <p className="text-muted" style={{ fontStyle: 'italic', lineHeight: 1.6, flex: 1, marginBottom: '1.5rem' }}>
                  "{donor.quote}"
                </p>
                <div className="flex justify-between items-center" style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.35rem 0.75rem', borderRadius: '4px', background: '#faebd7', color: 'var(--primary)', ...(donor.amountStyle || {}) }}>
                    🐾 {donor.amount}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    {donor.time}
                  </div>
                </div>
              </div>
            ))}

            {/* Become a Guardian Promo Card (Only show if recent filter is active and searching is off and visible) */}
            {activeFilter === 'recent' && !searchKeyword && visibleCount > 0 && (
              <div className="card animate-fade-in" style={{ background: '#a3e6b7', gridColumn: 'span 2', display: 'flex', gap: '2rem', alignItems: 'center', animationDelay: '300ms' }}>
                <div style={{ width: '120px', height: '120px', background: '#2d6a4f', borderRadius: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '3rem', color: 'white' }}>🎖️</span>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', color: '#176536', marginBottom: '0.5rem' }}>HIGHLIGHT</div>
                  <h2 className="heading-md" style={{ color: '#176536', marginBottom: '1rem' }}>Become a Monthly Guardian</h2>
                  <p style={{ color: '#176536', opacity: 0.9, lineHeight: 1.5, marginBottom: '1.5rem', maxWidth: '500px' }}>
                    Join 450+ heroes who provide consistent food and medical care for our sanctuary residents. Every dollar ensures no bowl stays empty.
                  </p>
                  <Link href="/donation" className="btn" style={{ background: '#2d6a4f', color: 'white' }}>
                    Learn About Guardians
                  </Link>
                </div>
              </div>
            )}

            {filteredDonors.slice(3, visibleCount).map((donor, idx) => (
              <div key={idx + 3} className="card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%', animationDelay: `${((idx + 3) % 4) * 100}ms` }}>
                 <div className="flex gap-4 items-center" style={{ marginBottom: '1.5rem' }}>
                    <div style={{ width: '3.5rem', height: '3.5rem', borderRadius: '50%', background: donor.avatarBg, border: '2px solid white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}></div>
                    <div>
                      <h3 style={{ fontWeight: 700, fontSize: '1.125rem', margin: '0 0 0.25rem' }}>{donor.name}</h3>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.05em' }}>
                        {donor.icon} {donor.badge}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted" style={{ fontStyle: 'italic', lineHeight: 1.6, flex: 1, marginBottom: '1.5rem' }}>
                    "{donor.quote}"
                  </p>
                  <div className="flex justify-between items-center" style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.35rem 0.75rem', borderRadius: '4px', background: '#faebd7', color: 'var(--primary)', ...(donor.amountStyle || {}) }}>
                      🐾 {donor.amount}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                      {donor.time}
                    </div>
                  </div>
              </div>
            ))}
          </div>
        )}

        {visibleCount < filteredDonors.length && (
          <div className="text-center" style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
             <button 
               disabled={isLoading}
               onClick={handleLoadMore}
               style={{ color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: isLoading ? 'wait' : 'pointer', fontSize: '1rem', opacity: isLoading ? 0.6 : 1 }}
             >
               {isLoading ? 'Loading records...' : 'View all 2,492 donors ➔'}
             </button>
          </div>
        )}
      </section>
    </div>
  );
}
