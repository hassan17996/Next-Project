import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Footer() {
  const { data: session } = useSession();

  return (
    <footer className="bg-black border-top border-secondary py-5 mt-auto">
      <div className="container">
        <div className="row g-4 mb-4">

          {/* Brand */}
          <div className="col-md-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <i className="bi bi-bag-heart-fill text-primary fs-4" />
              <span className="fw-bold fs-5 text-light">SHNGILILA</span>
            </div>
            <p className="text-secondary small">
              Your go-to destination for premium tech products. Quality gear for the modern workspace.
            </p>
            {/* Auth status */}
            {session ? (
              <div className="d-flex align-items-center gap-2 mt-3">
                <img
                  src={session.user?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${session.user?.name}`}
                  alt={session.user?.name} width={28} height={28}
                  className="rounded-circle border border-primary"
                />
                <span className="text-secondary small">{session.user?.name}</span>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="btn btn-link btn-sm text-danger p-0 ms-1 text-decoration-none small"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn()}
                className="btn btn-outline-primary btn-sm mt-2 fw-semibold"
              >
                <i className="bi bi-person-circle me-1" />Sign In
              </button>
            )}
          </div>

          {/* Navigation */}
          <div className="col-md-2 offset-md-2">
            <h6 className="fw-semibold text-light mb-3">Navigation</h6>
            <ul className="list-unstyled small">
              {[
                ['/', 'Home'],
                ['/products', 'Products'],
                ['/news', 'News'],
                ['/contactus', 'Contact Us'],
              ].map(([href, label]) => (
                <li key={href} className="mb-2">
                  <Link href={href} className="text-secondary text-decoration-none">
                    {label}
                  </Link>
                </li>
              ))}
              {session && (
                <li className="mb-2">
                  <Link href="/users" className="text-secondary text-decoration-none">Users</Link>
                </li>
              )}
            </ul>
          </div>

          {/* Social */}
          <div className="col-md-4">
            <h6 className="fw-semibold text-light mb-3">Stay Connected</h6>
            <div className="d-flex gap-3">
              {[
                ['bi-instagram', 'https://www.instagram.com/hassan_17996/'],
                ['bi-github', 'https://github.com/hassan17996'],
                ['bi-linkedin', 'https://www.linkedin.com/in/hasansherif/'],
              ].map(([iconClass, href]) => (
                <a key={iconClass} href={href} target="_blank" rel="noreferrer"
                  className="text-secondary fs-5 text-decoration-none footer-social-link">
                  <i className={`bi ${iconClass}`} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-top border-secondary pt-4">
          <p className="mb-0 text-center text-secondary small">
            © {new Date().getFullYear()} SHNGILILA. All rights reserved. · Built with Next.js + MongoDB + NextAuth
          </p>
        </div>
      </div>
    </footer>
  );
}
