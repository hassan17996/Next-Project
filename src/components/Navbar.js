import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/news', label: 'News' },
    { href: '/contactus', label: 'Contact Us' },
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black border-bottom border-secondary sticky-top">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold fs-4 text-primary d-flex align-items-center gap-2">
          <i className="bi bi-bag-heart-fill" />
          SHNGILILA
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <i className="bi bi-list fs-3" />
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto gap-1">
            {links.map(({ href, label }) => {
              const isActive =
                router.pathname === href ||
                (href !== '/' && router.pathname.startsWith(href));
              return (
                <li className="nav-item" key={href}>
                  <Link
                    href={href}
                    className={`nav-link px-3 py-2 fw-medium rounded ${isActive ? 'active' : 'text-secondary'}`}
                  >
                    {label}
                    {href === '/news' && (
                      <span className="badge bg-danger ms-1" style={{ fontSize: '0.6rem' }}>SSR</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/products/form" className="btn btn-primary ms-3 fw-semibold">
            <i className="bi bi-plus-lg me-1" />
            Add Product
          </Link>
        </div>
      </div>
    </nav>
  );
}
