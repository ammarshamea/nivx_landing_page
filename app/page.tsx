import { redirect } from "next/navigation";

// Root path redirects to default locale (ar)
// next-intl middleware handles this for most cases, this is a fallback
export default function RootPage() {
  redirect("/ar");
}
