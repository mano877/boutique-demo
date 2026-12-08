import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <div className="wrap section">
      <h1 className="max-w-3xl text-title">This page has gone out of season.</h1>
      <p className="mt-5 max-w-md text-umber">The link may be old, or the piece may have sold out for good.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link to="/new" className="btn btn-ink">
          Shop new arrivals
        </Link>
        <Link to="/" className="btn btn-line">
          Back to the homepage
        </Link>
      </div>
    </div>
  );
}
