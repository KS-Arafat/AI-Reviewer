import type { AuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const authOpts: AuthOptions = {
  providers: [
    GoogleProvider({
      name: "Google",
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      const allowedEmails = (process.env.ALLOWED_ADMIN_EMAILS ?? "")
        .split(",")
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean);

      return Boolean(
        user.email &&
          allowedEmails.includes(user.email.trim().toLowerCase()),
      );
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 24 * 3600,
  },
};

export default authOpts;
