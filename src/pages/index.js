import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head><title>NexShop — Home</title></Head>

      <div className="py-5 bg-dark text-light">
        <div className="container text-center py-5">
          <div
            className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4"
            style={{ width: 100, height: 100 }}
          >
            <i className="bi bi-bag-heart-fill text-primary" style={{ fontSize: '2.5rem' }} />
          </div>
          <h1 className="fw-bold display-5 mb-3">Welcome to SHNGILILA</h1>
          <p className="text-secondary fs-5 mb-4" style={{ maxWidth: 500, margin: '0 auto' }}>
            Your go-to destination for premium tech products. Browse, manage, and shop the best gear.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link href="/products" className="btn btn-primary btn-lg fw-semibold px-5">
              <i className="bi bi-grid me-2" />Browse Products
            </Link>
            <Link href="/products/form" className="btn btn-outline-secondary btn-lg fw-semibold px-5">
              <i className="bi bi-plus-lg me-2" />Add Product
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
