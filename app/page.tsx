import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ backgroundColor: '#fcfaf7', minHeight: '100vh', paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <section className="container" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
        <div className="flex justify-between items-center" style={{ gap: '4rem', flexWrap: 'wrap' }}>
          
          {/* Left Text */}
          <div style={{ flex: '1 1 500px' }} className="animate-fade-in">
            <span className="badge" style={{ backgroundColor: '#a4f0e4', color: '#006d77', marginBottom: '1.5rem', fontWeight: 600, padding: '0.4rem 1rem' }}>
              ♥ Over 5,000 animals rescued this year
            </span>
            <h1 style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: '4.5rem', 
              fontWeight: 800, 
              lineHeight: 1.1, 
              letterSpacing: '-0.02em',
              color: 'var(--teal-800)',
              marginBottom: '1.5rem'
            }}>
              Every life<br />deserves a<br />
              <span style={{ color: '#c47012' }}>second</span> <span style={{ color: '#006d77' }}>story.</span>
            </h1>
            <p className="text-muted" style={{ fontSize: '1.125rem', lineHeight: 1.6, marginBottom: '2.5rem', maxWidth: '450px' }}>
              PetConnect connects compassionate donors with the world's most vulnerable animals. Your contribution provides medical care, nutrition, and the hope of a forever home.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/impact" className="btn" style={{ backgroundColor: '#ff9800', color: 'white', padding: '0.875rem 2rem' }}>
                Start Your Impact
              </Link>
              <Link href="/donation" className="btn" style={{ backgroundColor: '#006d77', color: 'white', padding: '0.875rem 2rem' }}>
                Donate Now
              </Link>
            </div>
          </div>
          
          {/* Right Image Container */}
          <div style={{ flex: '1 1 500px', position: 'relative' }} className="animate-fade-in delay-200">
            <div style={{ 
              position: 'relative', 
              width: '100%', 
              paddingBottom: '100%', 
              borderRadius: '2rem', 
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)'
            }}>
              <Image 
                src="/images/home_new_hero_dog.png" 
                alt="Happy Golden Retriever" 
                fill 
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
            
            {/* Pop-up Overlay */}
            <div style={{
              position: 'absolute',
              bottom: '-1rem',
              left: '-2rem',
              backgroundColor: 'white',
              padding: '1.5rem',
              borderRadius: '1.25rem',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              maxWidth: '300px',
              zIndex: 10
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#006d77', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                MARLOW'S JOURNEY
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                "Because of PetConnect, Marlow found a family who loves him after three years in the shelter."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Pillars Section */}
      <section className="container" style={{ paddingBottom: '6rem' }}>
        <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', color: '#006d77', fontWeight: 700, marginBottom: '0.5rem' }}>
          Our Mission Pillars
        </h2>
        <p className="text-muted" style={{ marginBottom: '3rem', maxWidth: '500px', lineHeight: 1.5 }}>
          We focus on three primary avenues to ensure every animal gets the care they need before finding their permanent family.
        </p>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
          
          {/* Card 1: Immediate Medical Relief */}
          <div style={{ gridColumn: 'span 8', backgroundColor: 'white', borderRadius: '1.5rem', padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ width: '3rem', height: '3rem', backgroundColor: '#ffd7d7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d32f2f', marginBottom: '1.5rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z"></path><path d="M12 9v6"></path><path d="M9 12h6"></path></svg>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--foreground)' }}>Immediate Medical Relief</h3>
            <p className="text-muted" style={{ lineHeight: 1.6, marginBottom: '2rem', maxWidth: '400px' }}>
              From emergency surgeries to specialized rehabilitative therapy, we ensure no animal is denied care due to funding.
            </p>
            <Link href="/impact" style={{ color: '#006d77', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View Urgent Cases →
            </Link>
          </div>

          {/* Card 2: Global Support Network */}
          <div style={{ gridColumn: 'span 4', backgroundColor: '#006d77', borderRadius: '1.5rem', padding: '2.5rem', color: 'white', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>Global Support Network</h3>
            <p style={{ fontSize: '0.875rem', opacity: 0.9, lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Connecting 450+ shelters worldwide with local and international donors.
            </p>
            <div style={{ position: 'relative', flex: 1, minHeight: '140px', borderRadius: '1rem', overflow: 'hidden' }}>
              <Image src="/images/impact_hero_hug_1775815028143.png" alt="People with dog" fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
          </div>

          {/* Card 3: 100% Direct Impact */}
          <div style={{ gridColumn: 'span 4', backgroundColor: '#004d55', borderRadius: '1.5rem', padding: '2.5rem', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.25rem' }}>100%</h3>
            <p style={{ fontWeight: 700, marginBottom: '1rem' }}>Direct Impact</p>
            <p style={{ fontSize: '0.875rem', opacity: 0.8, lineHeight: 1.5, margin: 0 }}>
              Every penny donated goes directly to the care of the animal you choose to support. Administrative costs are covered by corporate partners.
            </p>
          </div>

          {/* Card 4: Transforming Stories */}
          <div style={{ gridColumn: 'span 8', backgroundColor: '#e9e7e4', borderRadius: '1.5rem', display: 'flex', overflow: 'hidden' }}>
            <div style={{ flex: 1, padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', color: '#006d77' }}>Transforming Stories</h3>
              <p className="text-muted" style={{ lineHeight: 1.5, marginBottom: '2rem' }}>
                Read the latest adoption stories and see the tangible impact your donations make every single day.
              </p>
              <div>
                <Link href="/wall-of-love" className="btn" style={{ backgroundColor: 'white', color: '#006d77', fontWeight: 600, padding: '0.75rem 1.5rem' }}>
                  Read Journal
                </Link>
              </div>
            </div>
            <div style={{ width: '40%', position: 'relative' }}>
              <Image src="/images/home_cat_barnaby_1775815092551.png" alt="Cat in window" fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
          </div>

        </div>
      </section>

      {/* Make a Difference Today */}
      <section className="container" style={{ paddingBottom: '4rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', color: '#006d77', fontWeight: 700, marginBottom: '1rem' }}>
          Make a Difference Today
        </h2>
        <p className="text-muted" style={{ marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.5 }}>
          Small actions lead to big changes. Choose how you want to help us save more lives.
        </p>

        <div className="flex justify-center flex-wrap gap-4" style={{ marginBottom: '2rem' }}>
          
          {/* Option ₱750 */}
          <div style={{ backgroundColor: 'white', padding: '3rem 2.5rem', borderRadius: '1.5rem', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', minWidth: '280px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#006d77', marginBottom: '0.25rem' }}>₱750</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Week of Nutrition</div>
            <Link href="/donation?amount=750" className="btn" style={{ width: '100%', border: '1px solid #006d77', color: '#006d77', backgroundColor: 'transparent' }}>
              Select
            </Link>
          </div>

          {/* Option ₱2,500 (Main) */}
          <div style={{ backgroundColor: '#006d77', padding: '3rem 2.5rem', borderRadius: '1.5rem', boxShadow: '0 15px 40px rgba(0,109,119,0.2)', minWidth: '280px', transform: 'scale(1.05)', zIndex: 2, color: 'white' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem' }}>₱2,500</div>
            <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '2.5rem' }}>Vaccination Pack</div>
            <Link href="/donation?amount=2500" className="btn" style={{ width: '100%', backgroundColor: '#ff9800', color: 'white', border: 'none' }}>
              Most Popular
            </Link>
          </div>

          {/* Option ₱5,000 */}
          <div style={{ backgroundColor: 'white', padding: '3rem 2.5rem', borderRadius: '1.5rem', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', minWidth: '280px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#006d77', marginBottom: '0.25rem' }}>₱5,000</div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Emergency Surgery</div>
            <Link href="/donation?amount=5000" className="btn" style={{ width: '100%', border: '1px solid #006d77', color: '#006d77', backgroundColor: 'transparent' }}>
              Select
            </Link>
          </div>

        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', color: '#006d77', fontSize: '0.875rem', fontWeight: 600 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          Secure encrypted payments via PetConnect Trust™
        </div>
      </section>

    </div>
  );
}
