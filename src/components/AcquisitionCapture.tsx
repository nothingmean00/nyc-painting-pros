"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { captureFirstVisit } from "@/lib/acquisition-client";

export function AcquisitionCapture() {
  const path = usePathname();
  useEffect(() => { captureFirstVisit(); }, [path]);
  return null;
}
