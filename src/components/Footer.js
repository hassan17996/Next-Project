import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-top border-secondary py-5 mt-auto">
      <div className="container">
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <i className="bi bi-bag-heart-fill text-primary fs-4" />
              <span className="fw-bold fs-5 text-light">SHNGILILA</span>
            </div>
            <p className="text-secondary small">
              Your go-to destination for premium tech products. Quality gear for
              the modern workspace.
            </p>
          </div>

          <div className="col-md-2 offset-md-2">
            <h6 className="fw-semibold text-light mb-3">Navigation</h6>
            <ul className="list-unstyled small">
              {[
                ["/", "Home"],
                ["/products", "Products"],
                ["/contactus", "Contact Us"],
              ].map(([href, label]) => (
                <li key={href} className="mb-2">
                  <Link
                    href={href}
                    className="text-secondary text-decoration-none"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="fw-semibold text-light mb-3">Stay Connected</h6>
            <div className="d-flex gap-3">
              {[
                ["bi-instagram", "https://www.instagram.com/hassan_17996/"],
                ["bi-github", "https://github.com/hassan17996"],
                ["bi-linkedin", "https://www.linkedin.com/in/hasansherif/"],
              ].map(([iconClass, href]) => (
                <a
                  key={iconClass}
                  href={href}
                  className="text-secondary fs-5 text-decoration-none"
                >
                  <i className={`bi ${iconClass}`} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-top border-secondary pt-4">
          <p className="mb-0 text-center text-secondary small">
            © {new Date().getFullYear()} SHNGILILA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
