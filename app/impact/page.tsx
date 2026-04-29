'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function ImpactPage() {
  const [stories, setStories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStories() {
      try {
        const { data, error } = await supabase
          .from('impact_stories')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching impact stories:', error.message);
          return;
        }
        setStories(data || []);
      } catch (err: any) {
        console.error('Unexpected error fetching impact stories:', err.message || err);
      } finally {
        setLoading(false);
      }
    }

    fetchStories();
  }, []);

  return (
    <div style={{ backgroundColor: '#fcfaf7', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* Header Section */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '3rem' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#c47012', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
          EVIDENCE OF LOVE
        </div>
        <div className="flex justify-between items-end" style={{ flexWrap: 'wrap', gap: '2rem' }}>
          <h1 style={{ 
            fontFamily: 'var(--font-heading)',
            fontSize: '3.5rem', 
            fontWeight: 800, 
            lineHeight: 1.1, 
            letterSpacing: '-0.02em',
            color: 'var(--teal-800)',
            flex: '1 1 500px'
          }}>
            Your kindness,<br />
            <span style={{ color: '#006d77', fontStyle: 'italic' }}>captured in every<br />moment.</span>
          </h1>
          <p className="text-muted" style={{ flex: '1 1 300px', fontSize: '1rem', lineHeight: 1.6, margin: 0, paddingBottom: '0.5rem', maxWidth: '400px' }}>
            Every dollar donated transforms into a meal, a medical checkup, or a warm bed. This is the tangible impact of your generosity.
          </p>
        </div>
      </section>

      {/* Hero Grid Section */}
      <section className="container" style={{ paddingBottom: '5rem' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(12, 1fr)', 
          gridAutoFlow: 'dense',
          gap: '1.5rem' 
        }}>
          
          {/* Main Dog Card */}
          <div style={{ gridColumn: 'span 8', position: 'relative', borderRadius: '1.5rem', overflow: 'hidden', minHeight: '400px' }}>
            <Image src="/images/home_dogs_hero_1775815077648.png" alt="A Full Belly for Bella" fill style={{ objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '2.5rem', color: 'white' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                📍 GREENFIELD SANCTUARY
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>A Full Belly for Bella</h2>
              <p style={{ fontSize: '0.875rem', opacity: 0.9, lineHeight: 1.5, maxWidth: '500px', margin: 0 }}>
                Thanks to our monthly sponsors, Bella and 42 other residents now receive specialized senior nutrition twice a day.
              </p>
            </div>
          </div>

          {/* Sleeping Cat Card */}
          <div style={{ gridColumn: 'span 4', gridRow: 'span 2', position: 'relative', borderRadius: '1.5rem', overflow: 'hidden', minHeight: '600px' }}>
            <Image src="/images/home_cat_barnaby_1775815092551.png" alt="Sleeping Kitten" fill style={{ objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '2.5rem', color: 'white' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ color: '#a4f0e4' }}>●</span> MORNING UPDATE
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Safe & Sound</h2>
              <p style={{ fontSize: '0.875rem', opacity: 0.9, lineHeight: 1.5, marginBottom: '1.5rem' }}>
                "Found outside a building in the cold last night. She had a warm bottle and formula to eat. First peaceful sleep in days."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#eee', overflow: 'hidden', position: 'relative' }}>
                   <Image src="/images/login_dog.png" alt="Author" fill style={{ objectFit: 'cover' }} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>Dr. Sarah Wen</div>
                  <div style={{ fontSize: '0.65rem', opacity: 0.7 }}>Veterinary ER</div>
                </div>
              </div>
            </div>
          </div>

          {/* Teal Metric Card */}
          <div style={{ gridColumn: 'span 4', backgroundColor: '#006d77', borderRadius: '1.5rem', padding: '2.5rem', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>♥</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)', marginBottom: '0.25rem' }}>1,240</div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.9, marginBottom: '1.5rem' }}>MEALS GIVEN THIS WEEK</div>
            <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: '1rem' }}></div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>equivalent to the weight of 5 adult elephants in dog food.</div>
          </div>

          {/* Stacked Cards */}
          <div style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ flex: 1, backgroundColor: '#f3f0ec', borderRadius: '1.5rem', padding: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ backgroundColor: 'white', padding: '0.75rem', borderRadius: '0.75rem', color: '#006d77' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z"></path><path d="M12 9v6"></path><path d="M9 12h6"></path></svg>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--foreground)' }}>18 Emergency Surgeries</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Funded by the Community Clinic.</div>
              </div>
            </div>
            <Link href="/donation" style={{ flex: 1, backgroundColor: '#ff9800', borderRadius: '1.5rem', padding: '2rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.25rem', marginBottom: '0.25rem' }}>Join the Pack</div>
                <div style={{ fontSize: '0.875rem', opacity: 0.9 }}>Monthly donors save more lives.</div>
              </div>
              <div style={{ fontSize: '1.5rem' }}>→</div>
            </Link>
          </div>

        </div>
      </section>

      {/* Sanctuary Build Section */}
      <section className="container" style={{ paddingBottom: '6rem' }}>
        <div className="flex" style={{ flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          
          <div style={{ flex: '1 1 500px', position: 'relative' }}>
            <div style={{ position: 'relative', width: '100%', paddingBottom: '65%', borderRadius: '1.5rem', overflow: 'hidden' }}>
              <Image src="/images/register_hero.png" alt="Sanctuary build" fill style={{ objectFit: 'cover' }} />
            </div>
            
            <div style={{ 
              position: 'absolute', 
              bottom: '-1.5rem', 
              right: '-1.5rem', 
              backgroundColor: 'white', 
              padding: '1.5rem', 
              borderRadius: '1.25rem', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
              maxWidth: '220px'
            }}>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#006d77', marginBottom: '0.25rem' }}>100%</div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                Of your donations goes directly to animal care and facilities.
              </p>
            </div>
          </div>

          <div style={{ flex: '1 1 400px' }}>
            <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', color: 'var(--foreground)', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>
              The "Quiet" Impact:<br />
              <span style={{ color: '#c47012' }}>Building a Forever Home</span>
            </h2>
            <p className="text-muted" style={{ lineHeight: 1.6, marginBottom: '2.5rem' }}>
              Beyond the food and medicine, your contributions fund the physical sanctuary. We've recently upgraded our "Paws-Down" feline wing and expanded our outdoor therapy garden.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', backgroundColor: '#e0f2f1', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#006d77' }}>📝</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--foreground)' }}>Transparent Reporting</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Detailed updates available to every donor in track.</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '2.5rem', height: '2.5rem', backgroundColor: '#e0f2f1', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#006d77' }}>🏥</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--foreground)' }}>On-Site Wellness Center</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>24/7 medical access for senior and special needs rescues.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Snapshots of Happiness */}
      <section className="container" style={{ paddingBottom: '6rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', color: 'var(--foreground)', fontWeight: 800, marginBottom: '0.5rem' }}>
          Snapshots of Happiness
        </h2>
        <p className="text-muted" style={{ marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
          Real-time photos from our sanctuary staff, documenting the daily wins made possible by you.
        </p>

        {loading ? (
          <div style={{ padding: '4rem 0', color: 'var(--text-muted)' }}>Loading stories...</div>
        ) : stories.length === 0 ? (
          <div style={{ padding: '4rem 0', color: 'var(--text-muted)' }}>No snapshots yet. Stay tuned!</div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
            gap: '1.5rem' 
          }}>
            {stories.map((item, idx) => (
              <div key={item.id} style={{ textAlign: 'left' }}>
                <div style={{ position: 'relative', width: '100%', paddingBottom: '100%', borderRadius: '1.25rem', overflow: 'hidden', marginBottom: '1rem' }}>
                  <Image src={item.image_url} alt={item.title} fill style={{ objectFit: 'cover' }} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--foreground)', marginBottom: '0.25rem' }}>{item.title}</h3>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(item.created_at).toLocaleDateString()}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA Footer Section */}
      <section className="container">
        <div style={{ 
          backgroundColor: '#006d77', 
          borderRadius: '2rem', 
          padding: '4rem 2rem', 
          textAlign: 'center', 
          color: 'white',
          boxShadow: '0 20px 40px rgba(0, 109, 119, 0.2)'
        }}>
          <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', fontWeight: 800, marginBottom: '1rem' }}>
            Write the next chapter today.
          </h2>
          <p style={{ fontSize: '1.125rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.5 }}>
            Your gift ensures that no bowl goes empty and no rescue goes without care tomorrow.
          </p>
          <div className="flex justify-center flex-wrap gap-4">
            <Link href="/donation" className="btn" style={{ backgroundColor: '#ff9800', color: 'white', padding: '1rem 2.5rem', fontSize: '1.125rem' }}>
              Donate Now
            </Link>
            <Link href="/wall-of-love" className="btn btn-outline" style={{ border: '2px solid rgba(255,255,255,0.3)', color: 'white', padding: '1rem 2.5rem', fontSize: '1.125rem' }}>
              View More Stories
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
}
