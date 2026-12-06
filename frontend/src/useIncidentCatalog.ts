import { useEffect, useSyncExternalStore } from "react";
import { useAuthenticatedFetch } from "./useAuthenticatedFetch";
import {
  incidentRevision,
  subscribeIncidents,
  installIncidentCatalog,
} from "./historicalEventCatalog";
export function useIncidentCatalog() {
  const fetcher = useAuthenticatedFetch();
  const revision = useSyncExternalStore(subscribeIncidents, incidentRevision);
  useEffect(() => {
    const controller = new AbortController();
    const refresh = async () => {
      try {
        const response = await fetcher("/api/incidents", {
          signal: controller.signal,
        });
        if (response.ok) {
          const payload = await response.json();
          if (!controller.signal.aborted)
            installIncidentCatalog(payload.events);
        }
      } catch {
        /* Keep the documented local catalog while disconnected. */
      }
    };
    void refresh();
    const listener = () => void refresh();
    window.addEventListener("incident-catalog-updated", listener);
    const timer = setInterval(listener, 60000);
    return () => {
      controller.abort();
      window.removeEventListener("incident-catalog-updated", listener);
      clearInterval(timer);
    };
  }, [fetcher]);
  return revision;
}
