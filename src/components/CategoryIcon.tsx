import React from "react";
import { Briefcase, Car, HeartPulse, Home, Plane, ShieldCheck } from "lucide-react";
import type { CategoryData } from "@/types/content";

export function CategoryIcon({
  name,
  className = "h-5 w-5",
}: {
  name: CategoryData["iconName"];
  className?: string;
}) {
  switch (name) {
    case "HeartPulse":
      return <HeartPulse className={className} aria-hidden="true" />;
    case "ShieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "Car":
      return <Car className={className} aria-hidden="true" />;
    case "Home":
      return <Home className={className} aria-hidden="true" />;
    case "Plane":
      return <Plane className={className} aria-hidden="true" />;
    case "Briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
  }
}
