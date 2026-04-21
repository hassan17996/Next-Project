import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();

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
          <Link href="/products/form" className="btn btn-primary ms-3 fw-semibold">
            <i className="bi bi-plus-lg me-1" />Add Product
          </Link>
        </div>
      </div>
    </nav>
  );
}
