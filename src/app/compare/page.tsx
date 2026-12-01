import { Compare } from "@/components/catalogue";
import { PageIntro } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Compare devices",
  "/compare",
  "Compare up to three phones or tablets by screen, camera, battery, storage and condition.",
);
export default function Page() {
  return (
    <>
      <PageIntro
        label="Device comparison"
        crumb="Compare"
        title="Side by side."
        description="Select up to three devices and take a closer look at what matters to you."
      />
      <Compare />
    </>
  );
}
