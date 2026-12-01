import { Story, People, Community } from "@/components/stories";
import { Crumbs } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Our story",
  "/about",
  "Meet Extreme Mobiles through photographs of the Township showroom, its glass counters and its trading floor.",
);
export default function Page() {
  return (
    <div className="subpage">
      <div className="wrap">
        <Crumbs items={[{ name: "Our story" }]} />
        <h1 className="sr-only">Our story</h1>
      </div>
      <Story />
      <People />
      <Community />
    </div>
  );
}
