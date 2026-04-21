import Head from 'next/head';
import Link from 'next/link';

export default function Custom404() {
  return (
    <>
      <Head><title>404 — Page Not Found | NexShop</title></Head>

      <div className="min-vh-100 bg-dark text-light d-flex align-items-center justify-content-center p-4 overflow-hidden position-relative">
        <div
          className="text-center position-relative"
          style={{ maxWidth: 560 }}
        >
          <div className="mb-2 d-inline-block">
            <h1 className="fw-bold text-primary mb-0 lh-1">404</h1>
          </div>

          <h2 className="fw-bold text-light mb-3 fs-2">You&apos;re Off the Map</h2>
          <p className="text-secondary mb-4 fs-5">
            The page you&apos;re looking for has drifted into the void. Let&apos;s get you back to familiar territory.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap mb-5">
            <Link href="/" className="btn btn-primary btn-lg fw-bold px-5">
              <i className="bi bi-house-fill me-2" />Go Home
            </Link>
            <Link href="/products" className="btn btn-outline-secondary btn-lg fw-semibold px-5">
              <i className="bi bi-grid me-2" />Browse Products
            </Link>
          </div>

          <div className="border-top border-secondary pt-4">
            <p className="text-secondary small mb-3">Quick Links</p>
            <div className="d-flex justify-content-center gap-4 flex-wrap">
              {[['/', 'Home'], ['/products', 'Products'], ['/contactus', 'Contact Us']].map(([href, label]) => (
                <Link key={href} href={href} className="text-primary text-decoration-none small fw-medium">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
