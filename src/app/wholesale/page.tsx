import { WholesaleBlock } from "@/components/enquiries";
import { Crumbs } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Wholesale trading",
  "/wholesale",
  "Prepare a model list and quantity enquiry for the Extreme Mobiles wholesale counter in Lahore.",
);
export default function Page() {
  return (
    <div className="subpage">
      <div className="wrap">
        <Crumbs items={[{ name: "Wholesale" }]} />
        <h1 className="sr-only">Wholesale trading</h1>
      </div>
      <WholesaleBlock />
    </div>
  );
}
