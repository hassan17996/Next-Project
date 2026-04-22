import { useSession, signIn } from 'next-auth/react';
import { useEffect } from 'react';

export function useRequireAuth() {
  const { data: session, status } = useSession();
  const loading = status === 'loading';

  useEffect(() => {
    if (!loading && !session) {
      signIn();
    }
  }, [loading, session]);

  return { session, loading };
}

export function AuthGuard({ children, fallback = null }) {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <div
        className="d-flex align-items-center justify-content-center bg-dark text-secondary"
        style={{ minHeight: '60vh' }}
      >
        <div className="spinner-border spinner-border-sm text-primary me-2" />
        Checking session…
      </div>
    );
  }

  if (!session) {
    return fallback || (
      <div
        className="d-flex align-items-center justify-content-center bg-dark"
        style={{ minHeight: '60vh' }}
      >
        <div className="card bg-dark border-secondary text-light p-5 text-center mx-3" style={{ maxWidth: 420 }}>
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary bg-opacity-10 mx-auto mb-3"
            style={{ width: 72, height: 72 }}
          >
            <i className="bi bi-lock-fill text-primary fs-2" />
          </div>
          <h5 className="fw-bold text-light mb-2">Members Only</h5>
          <p className="text-secondary small mb-4">
            You need to sign in to access this page.
          </p>
          <button
            onClick={() => signIn()}
            className="btn btn-primary fw-bold px-4"
          >
            <i className="bi bi-person-circle me-2" />Sign In
          </button>
        </div>
      </div>
    );
  }

  return children;
}
