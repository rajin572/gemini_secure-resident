import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/Components/ui/collapsible";
import { IFaqItem } from "@/types";

interface FaqItemProps {
  faq: IFaqItem;
  defaultOpen?: boolean;
}

const FaqItem = ({ faq, defaultOpen = false }: FaqItemProps) => {
  return (
    <Collapsible
      defaultOpen={defaultOpen}
      className="group/faq border-b border-slate-200 last:border-b-0"
    >
      <CollapsibleTrigger className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-black">
        <span>{faq.question}</span>
        <ChevronDown className="size-4 shrink-0 text-black transition-transform group-data-[state=open]/faq:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="px-4 pb-4 text-sm leading-relaxed text-black">
          {faq.answer}
        </p>
      </CollapsibleContent>
    </Collapsible>
  );
};

export default FaqItem;
