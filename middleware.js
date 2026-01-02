import Negotiator from "negotiator";
import { NextResponse } from "next/server";

let defaultLocale = "en";
let locales = ["en", "fr", "es", "bn"];

function getLocale(request) {
  const acceptLanguage = request.headers.get("accept-language") ?? undefined;
  const headers = { "accept-language": acceptLanguage };
  const languages = new Negotiator({ headers }).languages();

  return languages, locales, defaultLocale;
}

// This function can be marked `async` if using `await` inside
export function middleware(request) {
  //   return NextResponse.next();
  //   return NextResponse.json({ message: "Hello, world!" });
  //   console.log(request.nextUrl.pathname);
  //   if (request.url.includes("dashboard")) {
  //     return NextResponse.redirect(new URL("/", request.url));
  //   }
  //   return NextResponse.next();

  // return NextResponse.redirect(new URL("/", request.url));

  const pathname = request.nextUrl.pathname;

  const pathNameIsMissingLocale = locales.every(
    (locale) =>
      !pathname.startsWith(`/${locale}`) && !pathname.startsWith(`/${locale}`)
  );

  if (pathNameIsMissingLocale) {
    const locale = getLocale(request);
    return NextResponse.redirect(
      new URL(`/${locale}/${pathname}`, request.url)
    );
  }

  return NextResponse.next();
}

// export const config = {
//   matcher: ["/dashboard", "/about"],
// };

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    "/((?!_next).*)",
    // Optional: only run on root (/) URL
    // '/'
  ],
};
