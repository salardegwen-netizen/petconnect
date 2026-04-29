import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <Link href="/" className="logo" style={{ fontSize: '1.25rem', color: 'var(--teal-700)' }}>
            PetConnect
          </Link>
          <p className="text-muted" style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
            © 2024 PetConnect Sanctuary. Every life deserves a story.
          </p>
        </div>
        <div className="footer-links">
          <Link href="#" className="footer-link">Privacy Policy</Link>
          <Link href="#" className="footer-link">Terms of Service</Link>
          <Link href="#" className="footer-link">Contact Us</Link>
          <Link href="#" className="footer-link">About Our Mission</Link>
        </div>
      </div>
    </footer>
  );
}
