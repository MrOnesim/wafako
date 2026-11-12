import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Routes supprimées redirigées vers l'accueil (301)
const removedRoutes = [
  "/boissons",
  "/coffrets",
  "/xwe-fa",
  "/prestations",
  "/location",
  "/a-propos",
];

export default function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Redirection des anciennes routes supprimées vers l'accueil
  if (removedRoutes.includes(path)) {
    return NextResponse.redirect(new URL("/", request.url), 301);
  }

  const token = request.cookies.get("next-auth.session-token")?.value;

  // Routes admin réservées aux utilisateurs connectés
  if (request.nextUrl.pathname.startsWith("/admin") && !token) {
    return NextResponse.redirect(new URL("/connexion", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
