import NextAuth from 'next-auth';
import GithubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';

export const authOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  // Persist session data (name, email, image) into the JWT token
  callbacks: {
    async jwt({ token, user, account, profile }) {
      if (account && user) {
        token.provider = account.provider;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.provider = token.provider;
      }
      return session;
    },
  },

  pages: {
    signIn: '/auth/signin',   // custom sign-in page
    error: '/auth/error',     // custom error page
  },

  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);
