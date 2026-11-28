import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { HelpContactTone, IHelpContact } from "@/types";

const TONE_CLASSES: Record<HelpContactTone, { banner: string; button: string }> = {
  primary: { banner: "bg-[#155dfc]", button: "text-[#155dfc]" },
  danger: { banner: "bg-[#ef2b2d]", button: "text-[#ef2b2d]" },
  dark: { banner: "bg-[#082554]", button: "text-[#082554]" },
};

interface HelpContactBannerProps {
  contact: IHelpContact;
}

const HelpContactBanner = ({ contact }: HelpContactBannerProps) => {
  const tone = TONE_CLASSES[contact.tone];

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl px-5 py-4 text-white min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between",
        tone.banner
      )}
    >
      <div className="min-w-0">
        <p className="text-base font-semibold leading-tight">{contact.title}</p>
        <p className="text-sm text-white/90">{contact.description}</p>
      </div>
      <a
        href={`tel:${contact.phone}`}
        className={cn(
          "inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold transition-colors hover:bg-white/90",
          tone.button
        )}
      >
        <Phone className="size-4" />
        <span>{contact.actionLabel}</span>
      </a>
    </div>
  );
};

export default HelpContactBanner;
