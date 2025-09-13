import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const PUBLIC_PATHS = ["/mod", "/api/mod/login"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isProtected =
    (pathname.startsWith("/mod") || pathname.startsWith("/api/mod")) &&
    !PUBLIC_PATHS.includes(pathname);

  if (!isProtected) {
    return NextResponse.next();
  }

  const token = req.cookies.get("session")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/mod", req.url));
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    await jwtVerify(token, secret);
    return NextResponse.next();
  } catch (err) {
    return NextResponse.redirect(new URL("/mod", req.url));
  }
}

export const config = {
  matcher: ["/mod/:path*", "/api/mod/:path*"],
};
