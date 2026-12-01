"use client";
import { useRef, useState } from "react";
import {
  MessageCircle,
  ClipboardCopy,
  Check,
  Phone,
  MailOpen,
} from "lucide-react";
import { business, presentationMode, whatsappUrl } from "@/data/business";
import { track } from "@/lib/tracking";
import { Kicker, Photo } from "./ui";

type Kind = "Wholesale" | "Sell or exchange" | "Showroom";
interface Field {
  name: string;
  kind?: "number" | "textarea" | "select";
  options?: string[];
  optional?: boolean;
  min?: number;
  max?: number;
  placeholder?: string;
}
const fields: Record<Kind, Field[]> = {
  Wholesale: [
    { name: "Business name" },
    { name: "Contact person" },
    { name: "Required phone models", placeholder: "Models and storage sizes" },
    { name: "Estimated quantity", kind: "number", min: 1 },
    { name: "City" },
    { name: "Additional requirements", kind: "textarea", optional: true },
  ],
  "Sell or exchange": [
    { name: "Brand" },
    { name: "Model" },
    { name: "Storage" },
    {
      name: "Condition",
      kind: "select",
      options: ["Like new", "Good", "Visible wear", "Needs repair"],
    },
    {
      name: "PTA status",
      kind: "select",
      options: ["PTA approved", "Non-PTA", "Unknown"],
    },
    {
      name: "Battery health (%)",
      kind: "number",
      min: 0,
      max: 100,
      optional: true,
    },
    { name: "Expected price (PKR)", kind: "number", min: 0, optional: true },
    { name: "Additional information", kind: "textarea", optional: true },
  ],
  Showroom: [
    { name: "Your name", optional: true },
    {
      name: "Topic",
      kind: "select",
      options: [
        "Device availability",
        "Visit the showroom",
        "Product information",
        "Other enquiry",
      ],
    },
    {
      name: "Message",
      kind: "textarea",
      placeholder: "Which device or showroom detail can we help with?",
    },
  ],
};
export function WhatsAppAction({
  message,
  label = "Chat on WhatsApp",
  className = "btn lime",
  area = "showroom",
}: {
  message: string;
  label?: string;
  className?: string;
  area?: string;
}) {
  const url = whatsappUrl(message);
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className={className}
      onClick={() => track("whatsapp_click", { area })}
    >
      <MessageCircle size={17} />
      {label}
    </a>
  ) : (
    <a
      href={"/contact?draft=" + encodeURIComponent(message)}
      className={className}
    >
      <MailOpen size={17} />
      Prepare enquiry
    </a>
  );
}
export function External({
  href,
  event,
  children,
  className = "",
}: {
  href: string;
  event: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noreferrer"
      onClick={() => track(event)}
    >
      {children}
    </a>
  );
}
export function Call({ number = business.phone }: { number?: string | null }) {
  return number ? (
    <a
      href={"tel:" + number}
      className="text-link"
      onClick={() => track("call_click")}
    >
      <Phone size={16} />
      {number}
    </a>
  ) : null;
}
export function EnquiryForm({
  kind,
  initial = "",
}: {
  kind: Kind;
  initial?: string;
}) {
  const [draft, setDraft] = useState(""),
    [copied, setCopied] = useState(false);
  const draftRef = useRef<HTMLTextAreaElement>(null);
  const demo = kind === "Sell or exchange" && !business.exchangeAvailable;
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      draftRef.current?.focus();
      draftRef.current?.select();
    }
  }
  return (
    <form
      className="enquiry-form"
      onChange={() => {
        setDraft("");
        setCopied(false);
      }}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const lines = fields[kind].flatMap((f) => {
          const v = String(data.get(f.name) ?? "").trim();
          return v ? [f.name + ": " + v] : [];
        });
        setDraft(
          [
            "Assalam o Alaikum Extreme Mobiles!",
            "",
            kind + " enquiry",
            "",
            ...lines,
            "",
            kind === "Wholesale"
              ? "Please confirm available quantities and trade pricing."
              : kind === "Sell or exchange"
                ? "Please confirm whether this service is available and advise on inspection."
                : "Please share the relevant details.",
          ].join("\n"),
        );
        if (kind === "Wholesale")
          track("wholesale_enquiry", { stage: "draft" });
      }}
    >
      <div className="form-fields">
        {fields[kind].map((f) => (
          <label
            key={f.name}
            className={f.kind === "textarea" ? "field-wide" : ""}
          >
            {f.name}
            {f.optional && <small> (optional)</small>}
            {f.kind === "textarea" ? (
              <textarea
                defaultValue={f.name === "Message" ? initial : undefined}
                name={f.name}
                rows={3}
                maxLength={1500}
                required={!f.optional}
                placeholder={f.placeholder}
              />
            ) : f.kind === "select" ? (
              <select
                aria-label={f.name}
                name={f.name}
                required={!f.optional}
                defaultValue=""
              >
                <option disabled value="">
                  Select an option
                </option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                name={f.name}
                placeholder={f.placeholder}
                type={f.kind === "number" ? "number" : "text"}
                min={f.min}
                max={f.max}
                maxLength={160}
                required={!f.optional}
                pattern={!f.kind && !f.optional ? ".*\\S.*" : undefined}
              />
            )}
          </label>
        ))}
      </div>
      <button className="btn dark" type="submit">
        <MessageCircle size={17} />
        Prepare {demo ? "sample " : ""}enquiry
      </button>
      {draft && (
        <div className="draft-result" aria-live="polite">
          <h3>Your enquiry draft</h3>
          <textarea
            ref={draftRef}
            aria-label="Enquiry message"
            readOnly
            value={draft}
            rows={Math.min(12, draft.split("\n").length)}
          />
          <div className="actions">
            {!demo && business.whatsapp && (
              <WhatsAppAction
                message={draft}
                label="Open in WhatsApp"
                area={kind}
              />
            )}
            <button type="button" className="btn outline" onClick={copy}>
              {copied ? <Check size={16} /> : <ClipboardCopy size={16} />}{" "}
              {copied ? "Copied" : "Copy message"}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
export function WholesaleBlock() {
  return (
    <section className="wholesale section-space" id="wholesale">
      <div className="wrap">
        <div className="trade-banner">
          <Photo
            name="boxed-phones"
            alt="Boxed devices arranged along the trading counter"
          />
          <div>
            <Kicker>Wholesale trading</Kicker>
            <h2 className="display">
              Built for business.
              <br />
              <em>Powered by Extreme.</em>
            </h2>
          </div>
        </div>
        <div className="trade-grid">
          <div>
            <p className="eyeline">Trade desk</p>
            <h3>Make a wholesale enquiry.</h3>
            <p>
              Send the team your model list, quantities and city. They can
              confirm what is available and quote for your order.
            </p>
          </div>
          <EnquiryForm kind="Wholesale" />
        </div>
      </div>
    </section>
  );
}
export function Exchange() {
  if (!presentationMode && !business.exchangeAvailable) return null;
  return (
    <section className="wrap exchange">
      <details className="accordion">
        <summary>
          <span>
            <span className="eyeline">
              {business.exchangeAvailable
                ? "Device enquiries"
                : "Presentation preview · Service unconfirmed"}
            </span>
            Sell or exchange a device
          </span>
        </summary>
        <p>
          Describe the handset for a conversation with the team. Any final offer
          requires the showroom’s confirmation and inspection.
        </p>
        <EnquiryForm kind="Sell or exchange" />
      </details>
    </section>
  );
}
