import { Check } from "lucide-react";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import { IElectionSummary } from "@/types";

interface VoteConfirmedViewProps {
  election: IElectionSummary;
  onViewResults: () => void;
  onBackToHub: () => void;
}

const VoteConfirmedView = ({
  election,
  onViewResults,
  onBackToHub,
}: VoteConfirmedViewProps) => {
  const receipt = [
    { label: "Date & Time", value: "18 Oct 2026, 3:15 PM" },
    { label: "Voted By", value: "Jhon Doe (Lot 125)" },
    { label: "Election", value: election.title },
    { label: "Community", value: "Phoenix Park Village 1" },
  ];

  return (
    <ReuseCard className="max-w-4xl p-5 text-center sm:p-8">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-100 text-[#009966]">
        <span className="flex size-7 items-center justify-center rounded-full border-2 border-[#009966]">
          <Check className="size-4" strokeWidth={3} />
        </span>
      </div>

      <h2 className="mt-5 text-2xl font-semibold tracking-tight text-black">
        Household Ballot Recorded
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-black">
        Your vote for Phoenix Park Village 1 Executive Committee has been
        recorded anonymously on the estate cryptographic ledger.
      </p>

      <dl className="mx-auto mt-5 max-w-md space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm">
        {receipt.map((row) => (
          <div key={row.label} className="flex justify-between gap-4">
            <dt className="text-black">{row.label}</dt>
            <dd className="text-right font-semibold text-black">{row.value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-xs text-black">
        Official election results will be unsealed and published at the AGM on
        Sept 6, 2026.
      </p>

      <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          onClick={onViewResults}
          className="h-10 rounded-md border-slate-200 bg-white px-5 text-sm font-semibold text-black shadow-none hover:bg-slate-50 hover:text-black"
        >
          View Election Results
        </Button>
        <Button
          type="button"
          onClick={onBackToHub}
          className="h-10 rounded-md bg-[#155dfc] px-5 text-sm font-semibold text-white hover:bg-[#0f4fe0]"
        >
          Back to Community Hub
        </Button>
      </div>
    </ReuseCard>
  );
};

export default VoteConfirmedView;
