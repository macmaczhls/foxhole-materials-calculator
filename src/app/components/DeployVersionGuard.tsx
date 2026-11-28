"use client";

import { useEffect } from "react";
import {
  checkForNewerDeploy,
  getClientDeployVersion,
} from "@/lib/deployVersion";

/**
 * GitHub Pages cannot set per-file Cache-Control. This guard fetches a tiny
 * version file with a cache-busting query and reloads when a newer deploy is live.
 */
export function DeployVersionGuard() {
  useEffect(() => {
    const run = () => {
      void checkForNewerDeploy({
        clientVersion: getClientDeployVersion(),
        href: window.location.href,
        search: window.location.search,
        navigate: (nextHref) => {
          window.location.replace(nextHref);
        },
      });
    };

    run();

    const onVisible = () => {
      if (document.visibilityState === "visible") {
        run();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  return null;
}
