import { getProviders, signIn, getSession } from 'next-auth/react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';

const PROVIDER_META = {
  github: {
    icon: 'bi-github',
    label: 'Continue with GitHub',
    btnClass: 'btn-light text-dark',
  },
  google: {
    icon: 'bi-google',
    label: 'Continue with Google',
    btnClass: 'btn-outline-light',
  },
};

export async function getServerSideProps(context) {
  const session = await getSession(context);
  // Already logged in → redirect to products
  if (session) return { redirect: { destination: '/products', permanent: false } };

  const providers = await getProviders();
  return { props: { providers: providers ?? {} } };
}

export default function SignInPage({ providers }) {
  const router = useRouter();
  const { callbackUrl, error } = router.query;
  const [loadingProvider, setLoadingProvider] = useState(null);

  const errorMessages = {
    OAuthSignin: 'Could not start the OAuth sign-in flow.',
    OAuthCallback: 'Error in the OAuth callback.',
    OAuthCreateAccount: 'Could not create an account.',
    Callback: 'There was a problem with the sign-in callback.',
    default: 'An unexpected error occurred. Please try again.',
  };

  const handleSignIn = async (providerId) => {
    setLoadingProvider(providerId);
    await signIn(providerId, { callbackUrl: callbackUrl || '/products' });
  };

  return (
    <>
      <Head>
        <title>Sign In — SHNGILILA</title>
      </Head>

      <div
        className="min-vh-100 d-flex align-items-center justify-content-center bg-dark"
        style={{
          background: 'radial-gradient(ellipse at 60% 20%, rgba(108,99,255,0.12) 0%, transparent 70%), #0d0d0d',
        }}
      >
        <div className="w-100" style={{ maxWidth: 420 }}>
          <div className="card bg-dark border-secondary text-light shadow-lg mx-3 p-4">

            {/* Logo */}
            <div className="text-center mb-4">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-3 bg-primary bg-opacity-10 mb-3"
                style={{ width: 64, height: 64 }}
              >
                <i className="bi bi-bag-heart-fill text-primary fs-2" />
              </div>
              <h3 className="fw-bold text-light mb-1">Welcome to SHNGILILA</h3>
              <p className="text-secondary small mb-0">Sign in to unlock all products and features</p>
            </div>

            {/* Error */}
            {error && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2 mb-3">
                <i className="bi bi-exclamation-triangle-fill flex-shrink-0" />
                <span className="small">{errorMessages[error] || errorMessages.default}</span>
              </div>
            )}

            {/* What you get when logged in */}
            <div className="rounded-3 border border-secondary p-3 mb-4 bg-black bg-opacity-25">
              <p className="text-secondary small fw-semibold text-uppercase mb-2">
                <i className="bi bi-unlock me-1 text-primary" />Members get
              </p>
              {[
                'Full access to all products',
                'See More, Edit & Delete actions',
                'Real-time notifications',
                'Purchase history tracking',
              ].map((item) => (
                <div key={item} className="d-flex align-items-center gap-2 mb-1">
                  <i className="bi bi-check-circle-fill text-success small" />
                  <span className="text-secondary small">{item}</span>
                </div>
              ))}
            </div>

            {/* Provider buttons */}
            <div className="d-flex flex-column gap-3">
              {Object.values(providers).map((provider) => {
                const meta = PROVIDER_META[provider.id] || {
                  icon: 'bi-person-circle',
                  label: `Continue with ${provider.name}`,
                  btnClass: 'btn-outline-light',
                };
                const isLoading = loadingProvider === provider.id;
                return (
                  <button
                    key={provider.name}
                    onClick={() => handleSignIn(provider.id)}
                    disabled={!!loadingProvider}
                    className={`btn ${meta.btnClass} fw-semibold d-flex align-items-center justify-content-center gap-2 py-2`}
                  >
                    {isLoading ? (
                      <span className="spinner-border spinner-border-sm" />
                    ) : (
                      <i className={`bi ${meta.icon} fs-5`} />
                    )}
                    {isLoading ? 'Redirecting…' : meta.label}
                  </button>
                );
              })}
            </div>

            <p className="text-secondary text-center small mt-4 mb-0">
              By signing in you agree to our{' '}
              <span className="text-primary" style={{ cursor: 'pointer' }}>Terms of Service</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
