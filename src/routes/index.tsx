import { IconArrowUpRight } from "@tabler/icons-react";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [showMore, setShowMore] = useState(false);

  return (
    <main className="flex justify-center min-h-screen text-base px-8 sm:px-4 py-12 sm:py-28 2xl:pt-0 2xl:items-center">
      <div className="flex flex-col space-y-6 max-w-3xl w-full">
        <h3 className="font-serif font-semibold text-2xl sm:text-3xl">
          Session-Based Authentication with Tokenless CSRF Defense
        </h3>
        <div className="space-y-4">
          <p className="leading-6 text-justify">
            Session-based authentication stores a user&apos;s identity on the server and uses a
            cookie to associate requests with that session. Because browsers may send cookies
            automatically, a malicious site can try to make a signed-in user&apos;s browser send an
            unwanted request. This project reduces that CSRF risk without a synchronizer token or
            using the double submit cookie pattern, but by using Go&apos;s{" "}
            <code>http.CrossOriginProtection</code>, a restricted CORS policy, and a required custom
            header.
            {!showMore && "... "}{" "}
            <span>
              <Button
                variant="link"
                className="p-0 h-auto font-medium ml-1 text-muted-foreground"
                onClick={() => setShowMore(!showMore)}
              >
                {showMore ? "Show less" : "Show more"}
              </Button>
            </span>
          </p>
          <div className={cn("space-y-4", showMore ? "" : "hidden")}>
            <p>
              In local development, the frontend runs on localhost:5173 and the API on
              localhost:4000. Different ports make them cross-origin, but they are still same-site.
              The browser sends Sec-Fetch-Site: same-site, and SameSite=Lax cookies can be included
              with credentialed requests. CORS and Go&apos;s cross-origin protection allow requests
              from the frontend; the browser supplies the Origin header, and the custom header
              triggers a preflight. The session cookie is HttpOnly. Secure is disabled for local
              HTTP, and a Domain attribute is not needed for localhost.
            </p>
            <p>
              In production, the frontend could be at https://example.com and the API at
              https://api.example.com. They are cross-origin but same-site, so credentialed requests
              can include the session cookie. CORS and Go&apos;s cross-origin protection must allow
              the frontend&apos;s origin. For HTTPS, set Secure on the HttpOnly, SameSite=Lax
              cookie. A Domain attribute is not needed if only the API uses the cookie. Unsafe
              cross-origin browser requests from other origins are rejected; safe methods are
              allowed and must not change data.
            </p>
            <p>
              If the frontend and API are on different sites, such as example.com and api.test.com,
              the browser treats their requests as cross-site. The API can trust the frontend, but a
              SameSite=Lax cookie is not sent with cross-site fetch requests, so the API cannot
              identify the signed-in session and protected requests fail as unauthenticated.
              SameSite=None; Secure permits cross-site cookie use, but does not override browser
              privacy controls. Safari can block third-party cookies, while Firefox can partition
              them by top-level site to limit cross-site tracking. If blocked, the API receives no
              session cookie; if partitioned, the browser keeps separate cookie state for each
              top-level site. Keeping both apps on the same site avoids these cookie restrictions.
            </p>
          </div>
        </div>
        <Button variant="link" className="p-0 w-fit rounded-none" asChild>
          <a
            href="https://github.com/philipboen/tokenless-csrf-api"
            target="_blank"
            rel="noopener noreferrer"
          >
            View source on GitHub
            <IconArrowUpRight />
          </a>
        </Button>
      </div>
    </main>
  );
}
