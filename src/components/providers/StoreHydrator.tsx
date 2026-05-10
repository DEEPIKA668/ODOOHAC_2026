"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useTraveloopStore } from "@/store/useTraveloopStore";

export function StoreHydrator() {
  const status = useSession().status;
  const fetchTrips = useTraveloopStore((s) => s.fetchTrips);

  useEffect(() => {
    if (status === "authenticated") {
      fetchTrips();
    }
  }, [status, fetchTrips]);

  return null;
}
