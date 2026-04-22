import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '@/styles/globals.css';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { SessionProvider } from 'next-auth/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const NO_LAYOUT_ROUTES = ['/404', '/auth/signin', '/auth/error'];

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  const router = useRouter();
  const showLayout = !NO_LAYOUT_ROUTES.includes(router.pathname);

  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  return (
    <SessionProvider session={session}>
      <div className="d-flex flex-column min-vh-100 bg-dark text-light">
        {showLayout && <Navbar />}
        <main className="flex-grow-1">
          <Component {...pageProps} />
        </main>
        {showLayout && <Footer />}
      </div>
    </SessionProvider>
  );
}
