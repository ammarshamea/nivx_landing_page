import { redirect } from "next/navigation";

// The site always lives under a language prefix; Arabic is the default.
export default function RootPage() {
  redirect("/ar");
}
