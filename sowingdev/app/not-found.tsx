import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>Nothing has sprouted here</h1>
      <p>We couldn’t find the page you were looking for.</p>
      <Link href="/" className="button">
        Return home
      </Link>
    </div>
  );
}
