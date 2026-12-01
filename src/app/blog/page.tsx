import { Guides } from "@/components/stories";
import { PageIntro } from "@/components/ui";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Mobile buying guides",
  "/blog",
  "Practical guides to handset condition, battery health, storage and checking PTA status before you buy.",
);
export default function Page() {
  return (
    <>
      <PageIntro
        label="Buying guides"
        title="Before you buy."
        description="A few minutes of reading before your next visit to the counter."
      />
      <Guides all />
    </>
  );
}
