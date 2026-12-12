import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IFaq } from "@/types";
import FaqItem from "./FaqItem";

interface FaqSectionProps {
  faqs: IFaq[];
  isFetching: boolean;
  onSearch: (value: string) => void;
}

const FaqSection = ({ faqs, isFetching, onSearch }: FaqSectionProps) => {
  return (
    <ReuseCard className="p-5">
      <ReuseSearchInput
        className="w-full"
        placeholder="Search question that you want to ask"
        setSearch={onSearch}
        debounceDelay={200}
        inputClassName="h-11! rounded-md! border-slate-200! bg-white! text-sm! text-black! placeholder:text-slate-400!"
      />
      <h2 className="mt-5 text-sm font-semibold uppercase tracking-wide text-black">
        FAQ
      </h2>
      {isFetching ? (
        <div className="flex justify-center py-10">
          <SpinLoader />
        </div>
      ) : faqs.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">
          No questions found.
        </p>
      ) : (
        <div className="mt-2.5 overflow-hidden rounded-lg border border-slate-200">
          {faqs.map((faq, index) => (
            <FaqItem key={faq.id} faq={faq} defaultOpen={index === 0} />
          ))}
        </div>
      )}
    </ReuseCard>
  );
};

export default FaqSection;
