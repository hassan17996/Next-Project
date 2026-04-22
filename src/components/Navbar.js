import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Navbar() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const loading = status === 'loading';

  const links = [
    { href: '/', label: 'Home', icon: 'bi-house' },
    { href: '/products', label: 'Products', icon: 'bi-grid' },
    { href: '/users', label: 'Users', icon: 'bi-people' },
    { href: '/news', label: 'News', icon: 'bi-newspaper' },
    { href: '/contactus', label: 'Contact', icon: 'bi-envelope' },
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black border-bottom border-secondary sticky-top">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold fs-4 text-primary d-flex align-items-center gap-2">
          <i className="bi bi-bag-heart-fill" />SHNGILILA
        </Link>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <i className="bi bi-list fs-3" />
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto gap-1">
            {links.map(({ href, label, icon }) => {
              const isActive = router.pathname === href || (href !== '/' && router.pathname.startsWith(href));
              return (
                <li className="nav-item" key={href}>
                  <Link href={href} className={`nav-link px-3 py-2 fw-medium rounded ${isActive ? 'active' : 'text-secondary'}`}>
                    <i className={`bi ${icon} me-1`} />{label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="d-flex align-items-center gap-2 ms-3">
            {loading ? (
              <div className="spinner-border spinner-border-sm text-secondary" />
            ) : session ? (
              <>
                {/* Add Product — only for logged-in users */}
                <Link href="/products/form" className="btn btn-primary fw-semibold">
                  <i className="bi bi-plus-lg me-1" />Add Product
                </Link>

                {/* User avatar dropdown */}
                <div className="dropdown">
                  <button
                    className="btn btn-link p-0 border-0 d-flex align-items-center gap-2 text-decoration-none"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <img
                      src={session.user?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${session.user?.name}`}
                      alt={session.user?.name}
                      width={36}
                      height={36}
                      className="rounded-circle border border-primary"
                      style={{ objectFit: 'cover' }}
                    />
                    <i className="bi bi-chevron-down text-secondary small" />
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end bg-dark border-secondary mt-1" style={{ minWidth: 220 }}>
                    <li className="px-3 py-2 border-bottom border-secondary">
                      <div className="fw-semibold text-light small">{session.user?.name}</div>
                      <div className="text-secondary" style={{ fontSize: '0.75rem' }}>{session.user?.email}</div>
                      <span className="badge bg-primary bg-opacity-25 text-primary mt-1" style={{ fontSize: '0.7rem' }}>
                        <i className={`bi bi-${session.user?.provider === 'github' ? 'github' : 'google'} me-1`} />
                        {session.user?.provider}
                      </span>
                    </li>
                    <li>
                      <Link href="/users" className="dropdown-item text-secondary py-2">
                        <i className="bi bi-people me-2" />Manage Users
                      </Link>
                    </li>
                    <li>
                      <Link href="/news" className="dropdown-item text-secondary py-2">
                        <i className="bi bi-newspaper me-2" />News Feed
                      </Link>
                    </li>
                    <li><hr className="dropdown-divider border-secondary" /></li>
                    <li>
                      <button
                        onClick={() => signOut({ callbackUrl: '/' })}
                        className="dropdown-item text-danger py-2 fw-semibold"
                      >
                        <i className="bi bi-box-arrow-right me-2" />Sign Out
                      </button>
                    </li>
                  </ul>
                </div>
              </>
            ) : (
              <button
                onClick={() => signIn()}
                className="btn btn-primary fw-semibold"
              >
                <i className="bi bi-person-circle me-1" />Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
