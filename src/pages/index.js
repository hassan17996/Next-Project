import Head from 'next/head';
import Link from 'next/link';

const features = [
  { icon: 'bi-shield-check', title: 'Quality Assured', desc: 'Every product is curated and vetted by our team for premium quality.' },
  { icon: 'bi-lightning-charge', title: 'Fast Delivery', desc: 'Lightning-fast shipping so you get your gear when you need it.' },
  { icon: 'bi-arrow-repeat', title: 'Easy Returns', desc: '30-day hassle-free returns with no questions asked.' },
  { icon: 'bi-headset', title: '24/7 Support', desc: 'Our team is always here to help you with anything you need.' },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>SHNGILILA — Premium Tech Products</title>
        <meta name="description" content="Shop the latest premium tech products at NexShop." />
      </Head>

      <section className="py-5 text-center bg-dark text-light">
        <div className="container py-5">
          <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-3 py-2 mb-4 d-inline-flex align-items-center gap-2">
            <i className="bi bi-stars" />
            The Next Generation Store
          </span>

          <h1 className="display-4 fw-bold mb-4">
            Premium Gear for{' '}
            <span className="text-primary">Modern Creators</span>
          </h1>

          <p className="lead text-secondary mx-auto mb-5" style={{ maxWidth: 520 }}>
            Discover a handpicked collection of high-performance tech products built for the workspace of tomorrow.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap mb-5">
            <Link href="/products" className="btn btn-primary btn-lg fw-bold px-5">
              <i className="bi bi-grid-fill me-2" />Browse Products
            </Link>
            <Link href="/products/form" className="btn btn-outline-secondary btn-lg fw-semibold px-5">
              <i className="bi bi-plus-circle me-2" />Add Product
            </Link>
          </div>

          <div className="d-flex justify-content-center gap-5 flex-wrap">
            {[['200+', 'Products'], ['50K+', 'Happy Customers'], ['4.9★', 'Average Rating']].map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="fs-3 fw-bold text-light">{val}</div>
                <div className="text-secondary small">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-dark text-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-light">Why Choose SHNGILILA?</h2>
            <p className="text-secondary">We're committed to making your shopping experience exceptional.</p>
          </div>
          <div className="row g-4">
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="col-sm-6 col-lg-3">
                <div className="card h-100 bg-dark border-secondary text-center p-4">
                  <div className="mb-3">
                    <span className="p-3 rounded-3 bg-primary bg-opacity-10 d-inline-flex">
                      <i className={`bi ${icon} text-primary fs-3`} />
                    </span>
                  </div>
                  <h6 className="fw-bold text-light mb-2">{title}</h6>
                  <p className="text-secondary small mb-0">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-dark">
        <div className="container pb-4">
          <div className="rounded-4 p-5 text-center text-white bg-primary">
            <h2 className="fw-bold mb-3 fs-1">Ready to Explore?</h2>
            <p className="mb-4 fs-5 text-white-75">
              Browse our full catalog and find the perfect gear for your setup.
            </p>
            <Link href="/products" className="btn btn-light btn-lg fw-bold px-5 text-primary">
              Shop Now <i className="bi bi-arrow-right ms-2" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
