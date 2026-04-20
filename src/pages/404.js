import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Custom404() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <>
      <Head><title>404 — Page Not Found | NexShop</title></Head>

      <div className="min-vh-100 bg-dark text-light d-flex align-items-center justify-content-center p-4 overflow-hidden position-relative">

        {/* Glow blobs via Bootstrap bg + opacity */}
        <div className="position-absolute top-0 start-0 w-100 h-100 pointer-events-none" aria-hidden="true">
          <div className="bg-primary rounded-circle opacity-10 position-absolute"
            style={{ width: 400, height: 400, top: '5%', left: '10%', filter: 'blur(80px)' }} />
          <div className="bg-primary rounded-circle opacity-10 position-absolute"
            style={{ width: 300, height: 300, bottom: '5%', right: '5%', filter: 'blur(60px)' }} />
        </div>

        <div
          className="text-center position-relative"
          style={{
            maxWidth: 560, zIndex: 1,
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          {/* 404 number */}
          <div className="position-relative mb-2 d-inline-block">
            <h1 className="fw-bold text-primary mb-0 lh-1"
              style={{ fontSize: 'clamp(7rem, 18vw, 12rem)', letterSpacing: '-6px' }}>
              404
            </h1>
            {/* Floating compass */}
            <div
              className="position-absolute top-50 start-50 float-icon bg-primary bg-opacity-10 border border-primary border-opacity-25 rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: 64, height: 64 }}
            >
              <i className="bi bi-compass text-primary fs-3" />
            </div>
          </div>

          <h2 className="fw-bold text-light mb-3 fs-2">You're Off the Map</h2>
          <p className="text-secondary mb-5 fs-5">
            The page you're looking for has drifted into the void. Let's get you back to familiar territory.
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
              {[['/', 'Home'], ['/products', 'Products'], ['/contactus', 'Contact Us'], ['/products/form', 'Add Product']].map(([href, label]) => (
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
