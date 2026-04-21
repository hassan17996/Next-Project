import Head from 'next/head';
import { useEffect, useState } from 'react';
import Toast from '@/components/Toast';

const NEWS_ITEMS = [
  {
    id: 1,
    category: 'Technology',
    title: 'Next.js 15 Released with Major Performance Improvements',
    summary: 'The Next.js team has announced the release of version 15, featuring Turbopack as stable, improved ISR, and blazing fast builds.',
    date: '2025-06-01',
    icon: 'bi-lightning-charge-fill',
    color: 'text-warning',
  },
  {
    id: 2,
    category: 'E-Commerce',
    title: 'Online Shopping Hits Record High This Quarter',
    summary: 'Global e-commerce sales have reached an all-time high, driven by mobile shopping and improved delivery infrastructure.',
    date: '2025-05-28',
    icon: 'bi-graph-up-arrow',
    color: 'text-success',
  },
  {
    id: 3,
    category: 'Products',
    title: 'New Smartphone Models Announced for 2025',
    summary: 'Several leading manufacturers have unveiled flagship smartphones featuring next-generation chips and advanced camera systems.',
    date: '2025-05-20',
    icon: 'bi-phone-fill',
    color: 'text-primary',
  },
  {
    id: 4,
    category: 'Tech',
    title: 'JSON Server v2 Brings Real-Time Subscriptions',
    summary: 'The popular mock REST API tool now supports WebSocket subscriptions, making it easier to prototype real-time apps.',
    date: '2025-05-15',
    icon: 'bi-server',
    color: 'text-info',
  },
  {
    id: 5,
    category: 'Business',
    title: 'React Adoption Continues to Dominate Frontend Landscape',
    summary: 'Latest developer surveys show React remains the most-used frontend library for the fifth consecutive year.',
    date: '2025-05-10',
    icon: 'bi-code-slash',
    color: 'text-danger',
  },
];

const TOAST_MESSAGES = [
  'Breaking News: Product updated successfully!',
  'Alert: New products just dropped — check them out!',
  'Update: Stock levels have been refreshed.',
  'Flash Sale: 20% off selected items today only!',
  'Notice: Your wishlist has new arrivals.',
];

export async function getServerSideProps() {
  const randomToast = TOAST_MESSAGES[Math.floor(Math.random() * TOAST_MESSAGES.length)];

  return {
    props: {
      news: NEWS_ITEMS,
      toastMessage: randomToast,
      renderedAt: new Date().toISOString(),
    },
  };
}

export default function NewsPage({ news, toastMessage, renderedAt }) {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowToast(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Head><title>News — SHNGILILA</title></Head>

      <Toast
        message={toastMessage}
        show={showToast}
        onClose={() => setShowToast(false)}
      />

      <div className="py-5 bg-dark text-light">
        <div className="container">

          {/* Header */}
          <div className="mb-5">
            <p className="text-danger fw-semibold text-uppercase small mb-1">
              <i className="bi bi-broadcast me-1" />Live — SSR
            </p>
            <h2 className="fw-bold text-light mb-1">Latest News</h2>
            <p className="text-secondary mb-0">
              This page is server-side rendered on every request.
              <span className="ms-2 badge bg-secondary small">
                Rendered at: {new Date(renderedAt).toLocaleTimeString()}
              </span>
            </p>
          </div>

          {/* News Articles */}
          <div className="d-flex flex-column gap-4">
            {news.map((item) => (
              <div key={item.id} className="card bg-dark border-secondary text-light p-4">
                <div className="d-flex align-items-start gap-3">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{ width: 52, height: 52, background: 'rgba(108,99,255,0.12)' }}
                  >
                    <i className={`bi ${item.icon} ${item.color} fs-4`} />
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                      <span className="badge bg-primary small">{item.category}</span>
                      <span className="text-secondary small">
                        <i className="bi bi-calendar3 me-1" />{item.date}
                      </span>
                    </div>
                    <h5 className="fw-bold text-light mb-2">{item.title}</h5>
                    <p className="text-secondary mb-0 small">{item.summary}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SSR info badge */}
          <div className="text-center mt-5">
            <span className="badge bg-danger text-light small">
              <i className="bi bi-server me-1" />
              SSR — data fetched fresh on every page request
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
