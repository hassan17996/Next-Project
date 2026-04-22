import Head from 'next/head';
import Link from 'next/link';
import { useSession, signIn } from 'next-auth/react';

const features = [
  { icon: 'bi-shield-check', title: 'Quality Assured', desc: 'Every product is curated and vetted by our team for premium quality.' },
  { icon: 'bi-lightning-charge', title: 'Fast Delivery', desc: 'Lightning-fast shipping so you get your gear when you need it.' },
  { icon: 'bi-arrow-repeat', title: 'Easy Returns', desc: '30-day hassle-free returns with no questions asked.' },
  { icon: 'bi-headset', title: '24/7 Support', desc: 'Our team is always here to help you with anything you need.' },
];

export default function Home() {
  const { data: session } = useSession();

  return (
    <>
      <Head>
        <title>SHNGILILA — Premium Tech Products</title>
        <meta name="description" content="Shop the latest premium tech products at SHNGILILA." />
      </Head>

      <section className="py-2 text-center bg-dark text-light">
        <div className="container py-3 mt-4">

          {session && (
            <div className="d-inline-flex align-items-center gap-2 bg-success bg-opacity-10 border border-success border-opacity-25 rounded-pill px-3 py-1 mb-4">
              <img
                src={session.user?.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${session.user?.name}`}
                alt={session.user?.name}
                width={24} height={24}
                className="rounded-circle"
              />
              <span className="text-success small fw-semibold">
                Welcome back, {session.user?.name?.split(' ')[0]}!
              </span>
            </div>
          )}

          <h1 className="display-4 fw-bold mb-4">
            Premium Gear for <span className="text-primary">Modern Creators</span>
          </h1>

          <p className="lead text-secondary mx-auto mb-4" style={{ maxWidth: 520 }}>
            Discover a handpicked collection of high-performance tech products built for the workspace of tomorrow.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap mb-4">
            <Link href="/products" className="btn btn-primary btn-lg fw-bold px-5">
              <i className="bi bi-grid-fill me-2" />Browse Products
            </Link>
            {session ? (
              <Link href="/products/form" className="btn btn-outline-secondary btn-lg fw-semibold px-5">
                <i className="bi bi-plus-circle me-2" />Add Product
              </Link>
            ) : (
              <button onClick={() => signIn()} className="btn btn-outline-primary btn-lg fw-semibold px-5">
                <i className="bi bi-person-circle me-2" />Sign In to Unlock All
              </button>
            )}
          </div>

          <div className="d-flex justify-content-center gap-5 flex-wrap">
            {[['200+', 'Products'], ['50K+', 'Happy Customers'], ['4.8★', 'Average Rating']].map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="fs-3 fw-bold text-light">{val}</div>
                <div className="text-secondary small">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-2 bg-dark text-light">
        <div className="container py-3">
          <div className="text-center mb-4">
            <h2 className="fw-bold text-light">Why Choose SHNGILILA?</h2>
            <p className="text-secondary">We are committed to making your shopping experience exceptional.</p>
          </div>
          <div className="row">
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
    </>
  );
}
