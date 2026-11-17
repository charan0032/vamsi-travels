export const brand = process.env.NEXT_PUBLIC_BRAND_NAME || "Vamsi Travels";
export const city = process.env.NEXT_PUBLIC_CITY_FOCUS || "Kakinada";
export const primary = new URL(process.env.NEXT_PUBLIC_PRIMARY_DOMAIN || "https://kakinadatravels.in").origin;
export const secondary = new URL(process.env.NEXT_PUBLIC_SECONDARY_DOMAIN || "https://vamsitravels.in").origin;
export const redirectSecondary = process.env.NEXT_PUBLIC_REDIRECT_SECONDARY_TO_PRIMARY !== "false";
export function originForHost(host: string | null) {
  if (!redirectSecondary && host) {
    const hostname = host.toLowerCase().replace(/^www\./, "");
    for (const origin of [primary, secondary]) if (new URL(origin).host === hostname) return origin;
  }
  return primary;
}
