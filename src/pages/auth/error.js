import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

const errorMessages = {
  Configuration: 'There is a problem with the server configuration. Check your OAuth credentials in .env.local.',
  AccessDenied: 'You do not have permission to sign in.',
  Verification: 'The sign-in link is no longer valid.',
  Default: 'An unexpected error occurred during sign-in.',
};

export default function AuthErrorPage() {
  const { query } = useRouter();
  const message = errorMessages[query.error] || errorMessages.Default;

  return (
    <>
      <Head><title>Auth Error — SHNGILILA</title></Head>
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark">
        <div className="card bg-dark border-danger text-light p-5 text-center mx-3" style={{ maxWidth: 440 }}>
          <div className="mb-3">
            <i className="bi bi-shield-exclamation text-danger" style={{ fontSize: 48 }} />
          </div>
          <h4 className="fw-bold text-danger mb-2">Authentication Error</h4>
          <p className="text-secondary mb-4">{message}</p>
          <div className="d-flex gap-2 justify-content-center">
            <Link href="/auth/signin" className="btn btn-primary fw-semibold">
              <i className="bi bi-arrow-left me-2" />Try Again
            </Link>
            <Link href="/" className="btn btn-outline-secondary fw-semibold">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
