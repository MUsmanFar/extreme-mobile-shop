import { Locations, Reviews } from "@/components/stories";
import { Crumbs } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Visit our Lahore showroom",
  "/locations",
  "Find Extreme Mobiles at Shop LGF-52, Ideal Center, Mochipura Stop, Township, Lahore. Get directions or call ahead.",
);
export default function Page() {
  return (
    <div className="subpage">
      <div className="wrap">
        <Crumbs items={[{ name: "Locations" }]} />
        <h1 className="sr-only">Showroom locations</h1>
      </div>
      <Locations />
      <Reviews />
    </div>
  );
}
