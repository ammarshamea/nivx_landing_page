export const routes = {
  home: "",
  services: "services",
  capabilities: "capabilities",
  products: "products",
  process: "process",
  about: "about",
  contact: "contact",
} as const;

export type RouteKey = keyof typeof routes;

export function localizedPath(locale: string, route: RouteKey): string {
  const segment = routes[route];
  return segment ? `/${locale}/${segment}` : `/${locale}`;
}

export function switchLocalePath(pathname: string, locale: string, nextLocale: string): string {
  if (pathname.startsWith(`/${locale}`)) {
    return pathname.replace(`/${locale}`, `/${nextLocale}`);
  }
  return `/${nextLocale}`;
}
