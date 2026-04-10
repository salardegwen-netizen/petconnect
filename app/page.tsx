import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section container" style={{ paddingTop: '2rem' }}>
        <div className="flex justify-between items-center" style={{ gap: '4rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px' }} className="animate-fade-in">
            <span className="badge badge-green" style={{ marginBottom: '1.5rem' }}>Digital Sanctuary</span>
            <h1 className="heading-xl" style={{ marginBottom: '1.5rem' }}>
              Every wag tells a <br/><span className="text-italic-accent">story.</span>
            </h1>
            <p className="text-muted" style={{ fontSize: '1.125rem', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '400px' }}>
              Welcome to a space where compassion meets digital innovation. We provide a safe haven for rescued souls while connecting them with hearts like yours.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/donation" className="btn btn-primary">
                Help Us Feed the Hungry ♥
              </Link>
              <Link href="/wall-of-love" className="btn btn-secondary">
                Explore Stories
              </Link>
            </div>
          </div>
          <div style={{ flex: '1 1 400px' }} className="animate-fade-in delay-200">
            <div style={{ position: 'relative', width: '100%', paddingBottom: '120%', borderRadius: '2rem', overflow: 'hidden' }}>
              <Image 
                src="/images/home_sad_stray_puppy_1775824445730.png" 
                alt="Sad stray puppy on concrete" 
                fill 
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section" style={{ backgroundColor: 'var(--surface-alt)' }}>
        <div className="container">
          <h2 className="heading-md" style={{ marginBottom: '0.5rem' }}>Our Collective Impact</h2>
          <p className="text-muted" style={{ marginBottom: '3rem' }}>Small actions lead to massive transformations in these lives.</p>
          
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="card">
              <div className="badge badge-green" style={{ display: 'inline-flex', width: '2.5rem', height: '2.5rem', justifyContent: 'center', marginBottom: '1.5rem', borderRadius: '0.75rem' }}>🍴</div>
              <div className="heading-lg" style={{ color: 'var(--primary)', marginBottom: '0.25rem' }}>12,450+</div>
              <div className="text-muted" style={{ fontWeight: 600, marginBottom: '1.5rem' }}>Nutritious meals served this month</div>
              <div style={{ height: '6px', background: 'var(--surface-alt)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '76%', background: 'var(--primary)' }}></div>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>76% of our monthly goal achieved</div>
            </div>
            
            <div className="card card-dark flex flex-col justify-between">
              <div>
                <div className="badge badge-white" style={{ display: 'inline-flex', width: '2.5rem', height: '2.5rem', justifyContent: 'center', marginBottom: '1.5rem', borderRadius: '0.75rem', color: 'var(--primary)' }}>🏠</div>
                <div className="heading-lg" style={{ marginBottom: '0.25rem' }}>842</div>
                <div style={{ fontWeight: 600, marginBottom: '1.5rem' }}>Lives saved & rehomed in 2023</div>
              </div>
              <p style={{ fontSize: '0.875rem', opacity: 0.9, margin: 0, lineHeight: 1.5 }}>
                Every adoption represents a family made whole and a soul given a second chance at happiness.
              </p>
            </div>
            
            <div className="flex flex-col gap-6">
              <div className="card flex items-center gap-4" style={{ padding: '1.5rem' }}>
                <div className="badge" style={{ background: '#8c837a', color: 'white', width: '3rem', height: '3rem', display: 'flex', justifyContent: 'center', borderRadius: '50%' }}>+</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.25rem' }}>24/7</div>
                  <div className="text-muted" style={{ fontSize: '0.875rem' }}>Emergency medical support provided</div>
                </div>
              </div>
              
              <div className="card flex items-center gap-4" style={{ padding: '1.5rem', flex: 1 }}>
                <div style={{ display: 'flex' }}>
                   {/* Avatar placeholders using CSS styling */}
                   <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#ffc107', border: '2px solid white', zIndex: 3, position: 'relative' }}></div>
                   <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#4caf50', border: '2px solid white', marginLeft: '-1rem', zIndex: 2, position: 'relative' }}></div>
                   <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: '#f44336', border: '2px solid white', marginLeft: '-1rem', zIndex: 1, position: 'relative' }}></div>
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.125rem' }}>Join 1,200+ Supporters</div>
                  <div className="text-muted" style={{ fontSize: '0.875rem' }}>Be part of the sanctuary network.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stories Section */}
      <section className="section container">
        <div className="flex justify-between items-end" style={{ marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 className="heading-md" style={{ marginBottom: '0.5rem' }}>
              Success Stories from the <br/><span className="text-italic-accent">Wall of Love</span>
            </h2>
            <p className="text-muted">Witness the transformation of our residents from hopeless to home-bound.</p>
          </div>
          <Link href="/wall-of-love" style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            View All Stories ➔
          </Link>
        </div>
        
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
          <div>
            <div style={{ position: 'relative', width: '100%', paddingBottom: '60%', borderRadius: '1.5rem', overflow: 'hidden', marginBottom: '1.5rem' }}>
              <span className="badge badge-white" style={{ position: 'absolute', top: '1rem', left: '1rem', zIndex: 10 }}>Adopted</span>
              <Image src="/images/home_cat_barnaby_1775815092551.png" alt="Barnaby the cat" fill style={{ objectFit: 'cover' }} />
            </div>
            <h3 className="heading-sm" style={{ marginBottom: '1rem' }}>Barnaby's Journey: From the Streets to the Sofa</h3>
            <p className="text-muted" style={{ lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Found in an alleyway with tattered ears and a weary heart, Barnaby needed more than just food. He needed to trust again. Today, he's the king of a cozy living room in Bristol.
            </p>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>STORY BY SARAH. M</div>
          </div>
          
          <div>
            <div style={{ position: 'relative', width: '100%', paddingBottom: '60%', borderRadius: '1.5rem', overflow: 'hidden', marginBottom: '1.5rem' }}>
              <span className="badge badge-white" style={{ position: 'absolute', top: '1rem', left: '1rem', zIndex: 10 }}>Success</span>
              {/* placeholder image fallback if lunar wasn't generated */}
              <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, background: '#e0d8cc' }}>
                 <Image src="/images/impact_hero_hug_1775815028143.png" alt="Luna the dog" fill style={{ objectFit: 'cover' }} />
              </div>
            </div>
            <h3 className="heading-sm" style={{ marginBottom: '1rem' }}>Luna & The Art of Healing</h3>
            <p className="text-muted" style={{ lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Luna arrived with severe anxiety and a fear of the outdoors. Through our patience-first training program, she learned that the world isn't a scary place, just an playground waiting to happen.
            </p>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>STORY BY DAVID L.</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section container text-center">
        <div className="card" style={{ padding: '4rem 2rem', background: 'linear-gradient(to bottom, #f3f0ec, #fdfaf7)' }}>
          <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>Ready to make a<br/>difference?</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.6 }}>
            Your support provides medical care, warm beds, and high-quality meals to animals who have nowhere else to go. Join our mission today.
          </p>
          <div className="flex justify-center flex-wrap gap-4">
            <Link href="/donation" className="btn" style={{ background: '#7e8a75', color: 'white' }}>₱500 Feeds 3 Pets</Link>
            <Link href="/donation" className="btn btn-primary">₱1,250 Monthly Guardian</Link>
            <Link href="/donation" className="btn" style={{ background: '#7e8a75', color: 'white' }}>₱2,500 Emergency Care</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
