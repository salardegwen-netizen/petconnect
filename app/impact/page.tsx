import Image from 'next/image';
import Link from 'next/link';

export default function Impact() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section container" style={{ paddingTop: '2rem' }}>
        <div className="flex justify-between items-center" style={{ gap: '4rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px' }} className="animate-fade-in">
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '1rem', display: 'block' }}>
              Our Shared Journey
            </span>
            <h1 className="heading-xl" style={{ marginBottom: '1.5rem' }}>
              Transforming Lives,<br/><span className="text-italic-accent">One Paw at a Time.</span>
            </h1>
            <p className="text-muted" style={{ fontSize: '1.125rem', lineHeight: 1.6, marginBottom: '2rem', maxWidth: '400px' }}>
              At PetConnect, we believe every animal deserves a sanctuary. Our mission is to bridge the gap between compassionate hearts and pets in need through radical transparency and direct action.
            </p>
            <div className="badge badge-green" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
              <span style={{ marginRight: '0.5rem' }}>✓</span> 100% Transparency Rating
            </div>
          </div>
          <div style={{ flex: '1 1 400px' }} className="animate-fade-in delay-200">
            <div style={{ position: 'relative', width: '100%', paddingBottom: '110%', borderRadius: '2rem', overflow: 'hidden' }}>
              <Image 
                src="/images/impact_hero_hug_1775815028143.png" 
                alt="Woman hugging a dog" 
                fill 
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container" style={{ marginTop: '-4rem', position: 'relative', zIndex: 10 }}>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div className="card text-center">
            <div className="badge badge-green" style={{ display: 'inline-flex', width: '2.5rem', height: '2.5rem', justifyContent: 'center', marginBottom: '1rem', borderRadius: '0.75rem' }}>🍴</div>
            <div className="heading-md">1.2M+</div>
            <div className="text-muted" style={{ fontSize: '0.875rem' }}>Nutritious Meals Served</div>
          </div>
          <div className="card text-center">
            <div className="badge" style={{ background: '#a3e6b7', color: '#176536', display: 'inline-flex', width: '2.5rem', height: '2.5rem', justifyContent: 'center', marginBottom: '1rem', borderRadius: '0.75rem' }}>🏥</div>
            <div className="heading-md">45,000</div>
            <div className="text-muted" style={{ fontSize: '0.875rem' }}>Medical Treatments Funded</div>
          </div>
          <div className="card text-center">
            <div className="badge" style={{ background: '#a3e6b7', color: '#176536', display: 'inline-flex', width: '2.5rem', height: '2.5rem', justifyContent: 'center', marginBottom: '1rem', borderRadius: '0.75rem' }}>🏠</div>
            <div className="heading-md">8,200</div>
            <div className="text-muted" style={{ fontSize: '0.875rem' }}>Forever Homes Found</div>
          </div>
        </div>
      </section>

      {/* Ethics Section */}
      <section className="section" style={{ backgroundColor: 'var(--surface-alt)', marginTop: '4rem' }}>
        <div className="container text-center" style={{ marginBottom: '4rem' }}>
          <h2 className="heading-md" style={{ marginBottom: '1rem' }}>The Ethics of Giving</h2>
          <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            We operate with radical transparency. Your donation is a direct investment in the survival and happiness of an animal in crisis.
          </p>
        </div>
        
        <div className="container grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>
          <div className="flex flex-col gap-6" style={{ justifyContent: 'center' }}>
            <div>
              <div className="flex justify-between" style={{ marginBottom: '0.5rem', fontWeight: 600 }}>
                <span>Direct Animal Care</span>
                <span style={{ color: 'var(--primary)' }}>85%</span>
              </div>
              <div style={{ height: '8px', background: '#e7e5e4', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                <div style={{ height: '100%', width: '85%', background: 'var(--primary)' }}></div>
              </div>
              <p className="text-muted" style={{ fontSize: '0.75rem' }}>Covers food, specialized medicine, vaccinations, and emergency surgeries for sheltered animals.</p>
            </div>
            
            <div>
              <div className="flex justify-between" style={{ marginBottom: '0.5rem', fontWeight: 600 }}>
                <span>Shelter Infrastructure</span>
                <span>10%</span>
              </div>
              <div style={{ height: '8px', background: '#e7e5e4', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                <div style={{ height: '100%', width: '10%', background: '#8c837a' }}></div>
              </div>
              <p className="text-muted" style={{ fontSize: '0.75rem' }}>Expanding rescue capacity and maintaining safe, temperature-controlled environments.</p>
            </div>
            
            <div>
              <div className="flex justify-between" style={{ marginBottom: '0.5rem', fontWeight: 600 }}>
                <span>Operating & Education</span>
                <span>5%</span>
              </div>
              <div style={{ height: '8px', background: '#e7e5e4', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                <div style={{ height: '100%', width: '5%', background: '#57534e' }}></div>
              </div>
              <p className="text-muted" style={{ fontSize: '0.75rem' }}>Spreading awareness and ensuring we can reach more potential adopters worldwide.</p>
            </div>
          </div>
          
          <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--primary)', color: 'white', padding: '1rem', borderBottomLeftRadius: '1.5rem', fontWeight: 700, fontSize: '0.875rem' }}>
              Trusted Partner
            </div>
            <div style={{ width: '100%', height: '200px', background: '#dcd8d3', borderRadius: '1rem', marginBottom: '1.5rem', overflow: 'hidden', position: 'relative' }}>
              {/* Using hero dog as substitute */}
              <Image src="/images/home_dogs_hero_1775815077648.png" alt="Vet examining dog" fill style={{ objectFit: 'cover' }} />
            </div>
            <blockquote style={{ fontSize: '1.125rem', fontStyle: 'italic', lineHeight: 1.6, margin: '0 0 1.5rem', color: 'var(--foreground)' }}>
              "PetConnect isn't just a platform; they are our lifeline. When our clinic was overwhelmed during the winter crisis, they funded 50 emergency treatments in 24 hours."
            </blockquote>
            <div className="flex items-center gap-3">
              <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'var(--accent)' }}></div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>Dr. Sarah Chen</div>
                <div className="text-muted" style={{ fontSize: '0.75rem' }}>Founder, Paws of Hope Clinic</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Cards Grid */}
      <section className="section container">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ height: '240px', background: '#ccc', position: 'relative' }}>
              <Image src="/images/home_cat_barnaby_1775815092551.png" alt="Sleeping kitten" fill style={{ objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ margin: '0 0 0.5rem', fontWeight: 600 }}>Luna's Recovery</h3>
              <p className="text-muted" style={{ fontSize: '0.875rem', margin: 0 }}>Rescued from an abandoned factory, Luna's 3-month medical journey was fully funded by our community donors.</p>
            </div>
          </div>
          
          <div className="flex flex-col gap-6">
            <div className="card flex gap-4" style={{ padding: '1rem' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h3 style={{ margin: '0 0 0.5rem', fontWeight: 600, fontSize: '1rem' }}>Community Meals</h3>
                <p className="text-muted" style={{ fontSize: '0.75rem', margin: 0 }}>Weekly food distribution across 14 partner shelters in the Pacific Northwest.</p>
              </div>
              <div style={{ width: '120px', height: '120px', borderRadius: '0.75rem', overflow: 'hidden', background: '#ccc', position: 'relative' }}>
                <Image src="/images/impact_hero_hug_1775815028143.png" alt="Bowls" fill style={{ objectFit: 'cover' }} />
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="card card-dark flex-1">
                <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>🤝</div>
                <div className="heading-sm">850+</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Active Volunteers</div>
              </div>
              <div className="card flex-1" style={{ background: '#2d6a4f', color: 'white' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>🌍</div>
                <div className="heading-sm">12</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Countries Impacted</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section container text-center">
        <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>Be Part of the Sanctuary.</h2>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto 3rem', lineHeight: 1.6 }}>
          Your contribution today ensures that no animal has to wait for tomorrow's meal or medicine. Join 50,000+ donors making a difference.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/donation" className="btn btn-primary">Start Monthly Giving</Link>
          <Link href="/donation" className="btn btn-secondary">One-Time Gift</Link>
        </div>
      </section>
    </div>
  );
}
