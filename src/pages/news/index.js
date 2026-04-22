import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useSession, signIn } from 'next-auth/react';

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
    return { props: { news: [], toast: '', generatedAt: new Date().toISOString() } };
  }
}

const CATEGORY_COLORS = {
  Tech: 'primary', Database: 'success', React: 'info',
  Backend: 'warning', Tutorial: 'secondary', CSS: 'danger',
};

export default function NewsPage({ news, toast, generatedAt }) {
  const { data: session } = useSession();
  const isLoggedIn = !!session;
  const [showToast, setShowToast] = useState(false);

  // Only show toast notifications to logged-in users
  useEffect(() => {
    if (toast && isLoggedIn) {
      setShowToast(true);
      const t = setTimeout(() => setShowToast(false), 4500);
      return () => clearTimeout(t);
    }
  }, [toast, isLoggedIn]);

  return (
    <>
      <Head><title>Tech News — SHNGILILA</title></Head>

      {/* Toast — only for logged-in users */}
      {isLoggedIn && (
        <div className="toast-container position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1100 }}>
          <div className={`toast align-items-center text-bg-primary border-0 ${showToast ? 'show' : ''}`} role="alert">
            <div className="d-flex">
              <div className="toast-body fw-semibold">
                <i className="bi bi-bell-fill me-2" />{toast}
              </div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setShowToast(false)} />
            </div>
          </div>
        </div>
      )}

      <div className="py-5 bg-dark text-light">
        <div className="container">

          {/* Header */}
          <div className="mb-4">
            <p className="text-primary fw-semibold text-uppercase small mb-1">SSR · Server-Side Rendered</p>
            <h2 className="fw-bold text-light mb-1">Tech News</h2>
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <span className="text-secondary small">
                Page generated at: <span className="text-light">{new Date(generatedAt).toLocaleTimeString()}</span>
              </span>
              <span className="badge bg-success bg-opacity-25 text-success">Live on every request</span>
              {isLoggedIn ? (
                <span className="badge bg-primary bg-opacity-25 text-primary">
                  <i className="bi bi-bell-fill me-1" />Notifications ON
                </span>
              ) : (
                <span className="badge bg-secondary bg-opacity-25 text-secondary">
                  <i className="bi bi-bell-slash me-1" />Notifications OFF
                </span>
              )}
            </div>
          </div>

          {/* Guest notification banner */}
          {!isLoggedIn && (
            <div className="alert border border-secondary bg-black bg-opacity-50 d-flex align-items-center gap-3 mb-4 p-3 rounded-3">
              <i className="bi bi-bell-slash text-secondary fs-4 flex-shrink-0" />
              <div className="flex-grow-1">
                <div className="fw-semibold text-light small">Notifications are disabled for guests</div>
                <div className="text-secondary" style={{ fontSize: '0.8rem' }}>Sign in to receive live toast alerts on every page refresh.</div>
              </div>
              <button onClick={() => signIn()} className="btn btn-sm btn-outline-primary fw-semibold text-nowrap">
                <i className="bi bi-person-circle me-1" />Sign In
              </button>
            </div>
          )}

          {/* News Grid */}
          <div className="row g-4">
            {news.map((item) => (
              <div key={item.id} className="col-md-6 col-lg-4">
                <div className="card h-100 bg-dark border-secondary text-light overflow-hidden product-card">
                  <div style={{ height: 180, overflow: 'hidden' }}>
                    <img
                      src={item.image} alt={item.title}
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
                      <span className="text-secondary small"><i className="bi bi-person me-1" />{item.author}</span>
                      <span className="text-secondary small"><i className="bi bi-calendar3 me-1" />{item.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SSR info box */}
          <div className="mt-5 p-4 rounded-3 border border-secondary bg-black bg-opacity-50">
            <h6 className="text-primary fw-bold mb-2">
              <i className="bi bi-info-circle me-2" />How SSR works here
            </h6>
            <p className="text-secondary small mb-0">
              This page uses <code className="text-primary">getServerSideProps</code> — fresh data is fetched on every request.
              Toast notifications are only shown to <span className="text-primary">signed-in users</span>.
              Each reload generates a new random notification server-side.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
