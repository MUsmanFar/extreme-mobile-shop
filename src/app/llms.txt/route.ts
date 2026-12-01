import { business, presentationMode } from "@/data/business";
import { catalogueForMode } from "@/data/devices";
import { articles } from "@/data/editorial";
import { siteUrl, siteDescription } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const link = (title: string, path: string) => `- [${title}](${siteUrl(path) ?? path})`;
  const lines = [
    "# " + business.name, "", "> " + siteDescription, "",
    business.address, "",
    "## Showroom", "",
    link("Home", "/"), link("Mobiles", "/mobiles"), link("Compare devices", "/compare"),
    link("Wholesale", "/wholesale"), link("Our story", "/about"), link("Locations", "/locations"),
    link("Contact", "/contact"), "", "## Buying guides", "", link("All guides", "/blog"),
    ...articles.map(a => link(a.title, "/blog/" + a.slug)),
    "", "## Devices", "",
    presentationMode ? "The presentation catalogue illustrates models. Confirm stock and price with the showroom." : "Contact the showroom for current availability.",
    "", ...catalogueForMode(presentationMode).map(d => link(d.name, "/mobiles/" + d.slug)), "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
