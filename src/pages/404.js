import Link from 'next/link';
import Head from 'next/head';

export default function NotFound() {
  return (
    <>
      <Head><title>404 — Page Not Found</title></Head>
      <div className="min-vh-100 bg-dark d-flex align-items-center justify-content-center text-light">
        <div className="text-center">
          <h1 className="display-1 fw-bold text-primary">404</h1>
          <h4 className="fw-semibold mb-3">Page Not Found</h4>
          <p className="text-secondary mb-4">The page you are looking for does not exist.</p>
          <Link href="/" className="btn btn-primary fw-semibold px-4">
            <i className="bi bi-house me-2" />Go Home
          </Link>
        </div>
      </div>
    </>
  );
}
