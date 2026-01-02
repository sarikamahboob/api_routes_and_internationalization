// export async function GET(request) {
//   const requestHeaders = new Headers(request.headers);
//   requestHeaders.set("Content-Type", "application/json");
//   requestHeaders.set("Cache-Control", "max-age=3600");
//   const headerList = await headers();
//   const type = requestHeaders.get("Content-Type");
//   const cache = headerList.get("Cache-Control");
//   console.log(type, cache);
//   return new Response(
//     JSON.stringify({
//       name: "John Doe",
//       email: "john.doe@example.com",
//     }),
//     {
//       headers: requestHeaders,
//     }
//   );
// }

import { cookies, headers } from "next/headers";

export async function GET(request) {
  const headersList = await headers();
  console.log(headersList.get("Cookie"));
  console.log(request.cookies.get("name"));
  const cookieStore = await cookies();
  cookieStore.set("email", "john.doe@example.com");
  return new Response(
    JSON.stringify({
      name: "John Doe",
      email: "john.doe@example.com",
    }),
    {
      headers: { "Set-Cookie": "name=John Doe", "Set-Cookie": "theme=light" },
    }
  );
}
