import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  // The host answers unknown URLs with a 200, so tell search engines not to index them
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <section className="section">
      <div className="container">
        <h1 className="format-section__title">Page not found</h1>
        <p className="lead muted">There is nothing at this address. The link may be old or mistyped.</p>
        <div className="row" style={{ justifyContent: "flex-start" }}>
          <Link to="/" className="ghost">Go to the home page</Link>
          <Link to="/formats" className="ghost">Browse file formats</Link>
        </div>
      </div>
    </section>
  );
}
