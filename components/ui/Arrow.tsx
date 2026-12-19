import { ArrowUpRight } from "lucide-react";

/** Diagonal arrow that mirrors itself in right-to-left layouts (see .arrow). */
export default function Arrow({ className = "" }: { className?: string }) {
  return <ArrowUpRight aria-hidden="true" className={`arrow h-5 w-5 ${className}`} />;
}
