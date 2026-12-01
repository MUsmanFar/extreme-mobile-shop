import { notFound } from "next/navigation";
import { catalogueForMode, getDevice } from "@/data/devices";
import { presentationMode } from "@/data/business";
import { DeviceEdition } from "@/components/device-edition";
import { pageMeta } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return catalogueForMode(presentationMode).map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const d = getDevice(slug, presentationMode);
  return d
    ? pageMeta(
        d.name,
        "/mobiles/" + slug,
        "Explore " +
          d.name +
          " specifications, compare configurations and prepare a showroom enquiry.",
      )
    : {};
}
export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const d = getDevice(slug, presentationMode);
  if (!d) notFound();
  return <DeviceEdition device={d} />;
}
