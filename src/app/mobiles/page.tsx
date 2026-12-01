import { Catalogue } from "@/components/catalogue";
import { PageIntro } from "@/components/ui";
import { pageMeta } from "@/lib/site";
import { presentationMode } from "@/data/business";
export const metadata = pageMeta(
  "Explore mobiles",
  "/mobiles",
  "Discover phone and tablet configurations, filter by your preferences and request the current showroom price.",
);
export default async function Mobiles({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const initial = Object.fromEntries(
    Object.entries(query).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string",
    ),
  );
  return (
    <>
      <PageIntro
        label="Device collection"
        crumb="Mobiles"
        title="Explore mobiles."
        description={
          presentationMode
            ? "Browse illustrative sample configurations. Confirm current prices and stock with the showroom."
            : "Explore the catalogue and confirm availability directly with the showroom."
        }
      />
      <Catalogue key={JSON.stringify(initial)} initial={initial} />
    </>
  );
}
