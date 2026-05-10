import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/auth/login",
  },
});

export const config = {
  matcher: [
    "/((?!auth|share|api|_next/static|_next/image|favicon.ico).*)",
  ],
};
