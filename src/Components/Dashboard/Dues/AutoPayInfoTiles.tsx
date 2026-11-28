import { IAutoPaySettings } from "@/types";
import { formatCurrency } from "@/utils/formatMoney";
import { formatDayMonthYear } from "@/utils/dateFormet";

interface AutoPayInfoTilesProps {
  settings: IAutoPaySettings;
}

const AutoPayInfoTiles = ({ settings }: AutoPayInfoTilesProps) => {
  const tiles = [
    {
      label: "Next Payment",
      value: formatDayMonthYear(settings.nextPaymentDate),
      note: "Due Date",
      valueClassName: "text-sm font-semibold",
    },
    {
      label: "Amount",
      value: formatCurrency(settings.amount, settings.currency),
      note: "Monthly Dues",
      valueClassName: "font-mono text-sm font-bold",
    },
    {
      label: "Frequency",
      value: settings.frequency,
      note: settings.frequencyNote,
      valueClassName: "text-sm font-semibold",
    },
  ];

  return (
    <div className="mt-5 grid grid-cols-1 gap-3 min-[480px]:grid-cols-3">
      {tiles.map((tile) => (
        <div
          key={tile.label}
          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5"
        >
          <p className="text-sm text-black">{tile.label}</p>
          <p className={`mt-1 text-black ${tile.valueClassName}`}>
            {tile.value}
          </p>
          <p className="mt-0.5 text-xs text-black">{tile.note}</p>
        </div>
      ))}
    </div>
  );
};

export default AutoPayInfoTiles;
