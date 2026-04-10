import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <Link href="/" className="logo">
          PetConnect
        </Link>
        <div className="nav-links">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/wall-of-love" className="nav-link">Wall of Love</Link>
          <Link href="/impact" className="nav-link">Impact</Link>
          <Link href="/donation" className="nav-link">Donation</Link>
        </div>
        <Link href="/donation" className="btn btn-primary">
          Donate Now
        </Link>
      </div>
    </nav>
  );
}
