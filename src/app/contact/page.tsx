import { EnquiryForm, Call, External } from "@/components/enquiries";
import { PageIntro, Kicker } from "@/components/ui";
import { MapPin, Camera } from "lucide-react";
import { business } from "@/data/business";
import { pageMeta } from "@/lib/site";
export const metadata = pageMeta(
  "Contact the showroom",
  "/contact",
  "Ask Extreme Mobiles about a device or plan a visit to the Township showroom.",
);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ draft?: string }>;
}) {
  const { draft } = await searchParams;
  return (
    <>
      <PageIntro
        label="Contact"
        title="Talk to the showroom."
        description="Ask about a handset, check today’s availability or plan your visit."
      />
      <div className="wrap contact-grid">
        <aside>
          <Kicker>Township, Lahore</Kicker>
          <h2>Extreme Mobiles</h2>
          <address>{business.address}</address>
          <Call />
          <External
            className="text-link"
            href={business.directionsUrl}
            event="directions_click"
          >
            <MapPin size={17} />
            Get directions
          </External>
          <External
            className="text-link"
            href={business.instagram}
            event="instagram_click"
          >
            <Camera size={17} />
            {business.instagramHandle}
          </External>
        </aside>
        <EnquiryForm
          kind="Showroom"
          initial={typeof draft === "string" ? draft.slice(0, 1500) : ""}
        />
      </div>
    </>
  );
}
