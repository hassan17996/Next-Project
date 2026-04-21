import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@/styles/globals.css';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// pages not display navbar and footer
const NO_LAYOUT_ROUTES = ['/404'];

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const showLayout = !NO_LAYOUT_ROUTES.includes(router.pathname);

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <div className="d-flex flex-column min-vh-100 bg-dark text-light">
      {showLayout && <Navbar />}
      <main className="flex-grow-1">
        <Component {...pageProps} />
      </main>
      {showLayout && <Footer />}
    </div>
  );
}
