import { useEffect, useState } from 'react';
import Head from 'next/head';

// SSR — runs on every request
export async function getServerSideProps() {
  try {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const res = await fetch(`${BASE_URL}/api/news`);
    const json = await res.json();
    return {
      props: {
        news: json.data || [],
        toast: json.toast || '',
        generatedAt: json.generatedAt || new Date().toISOString(),
      },
    };
  } catch {
    return {
      props: { news: [], toast: '', generatedAt: new Date().toISOString() },
    };
  }
}

const CATEGORY_COLORS = {
  Tech: 'primary',
  Database: 'success',
  React: 'info',
  Backend: 'warning',
  Tutorial: 'secondary',
  CSS: 'danger',
};

export default function NewsPage({ news, toast, generatedAt }) {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (toast) {
      setShowToast(true);
      const t = setTimeout(() => setShowToast(false), 4500);
      return () => clearTimeout(t);
    }
  }, [toast]);

  return (
    <>
      <Head>
        <title>Tech News — SHNGILILA</title>
      </Head>

      {/* Toast Notification */}
      <div
        className="toast-container position-fixed bottom-0 end-0 p-3"
        style={{ zIndex: 1100 }}
      >
        <div
          className={`toast align-items-center text-bg-primary border-0 ${showToast ? 'show' : ''}`}
          role="alert"
          aria-live="assertive"
        >
          <div className="d-flex">
            <div className="toast-body fw-semibold">{toast}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setShowToast(false)}
            />
          </div>
        </div>
      </div>

      <div className="py-5 bg-dark text-light">
        <div className="container">

          {/* Header */}
          <div className="mb-5">
            <p className="text-primary fw-semibold text-uppercase small mb-1">SSR · Server-Side Rendered</p>
            <h2 className="fw-bold text-light mb-1">Tech News</h2>
            <p className="text-secondary mb-0">
              Page generated at: <span className="text-light">{new Date(generatedAt).toLocaleTimeString()}</span>
              <span className="ms-2 badge bg-success bg-opacity-25 text-success">Live on every request</span>
            </p>
          </div>

          {/* News Grid */}
          <div className="row g-4">
            {news.map((item) => (
              <div key={item.id} className="col-md-6 col-lg-4">
                <div className="card h-100 bg-dark border-secondary text-light overflow-hidden product-card">
                  <div style={{ height: 180, overflow: 'hidden' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-100 h-100 card-img-zoom"
                      style={{ objectFit: 'cover' }}
                      onError={(e) => { e.target.src = 'https://placehold.co/600x300?text=News'; }}
                    />
                  </div>
                  <div className="card-body d-flex flex-column gap-2 p-3">
                    <span className={`badge bg-${CATEGORY_COLORS[item.category] || 'secondary'} bg-opacity-25 text-${CATEGORY_COLORS[item.category] || 'secondary'} align-self-start`}>
                      {item.category}
                    </span>
                    <h6 className="fw-bold text-light mb-0">{item.title}</h6>
                    <p className="text-secondary small flex-grow-1 mb-0">{item.summary}</p>
                    <div className="d-flex justify-content-between align-items-center mt-auto pt-2 border-top border-secondary">
                      <span className="text-secondary small">
                        <i className="bi bi-person me-1" />{item.author}
                      </span>
                      <span className="text-secondary small">
                        <i className="bi bi-calendar3 me-1" />{item.date}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SSR Info Box */}
          <div className="mt-5 p-4 rounded-3 border border-secondary bg-black bg-opacity-50">
            <h6 className="text-primary fw-bold mb-2">
              <i className="bi bi-info-circle me-2" />How SSR works here
            </h6>
            <p className="text-secondary small mb-0">
              This page uses <code className="text-primary">getServerSideProps</code> — every time you reload,
              Next.js fetches fresh data from <code className="text-primary">/api/news</code> on the server
              before sending HTML to the browser. A new random toast notification is generated per request,
              proving the page is truly server-rendered each time.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
