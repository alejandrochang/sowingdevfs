import Link from 'next/link';
import Logo from './Logo';

export default function Navigation() {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        <Logo />
      </Link>
      <nav aria-label="Main">
        <Link href="/">Home</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
