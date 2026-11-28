import { Download, FileText, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import {
  outlineButtonClass,
  primaryButtonClass,
} from "@/Components/Dashboard/shared/formStyles";
import { cn } from "@/lib/utils";

const RECEIPT_ACTIONS = [
  { label: "View Receipt", icon: FileText },
  { label: "Email Receipt", icon: Mail },
  { label: "Download Receipt", icon: Download },
];

const PaymentResultActions = () => {
  return (
    <div className="space-y-3 border-t border-slate-200 p-5">
      <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-3">
        {RECEIPT_ACTIONS.map(({ label, icon: Icon }) => (
          <Button
            key={label}
            type="button"
            variant="outline"
            className={cn(outlineButtonClass, "h-10 px-3 font-medium")}
          >
            <Icon className="size-4" />
            <span>{label}</span>
          </Button>
        ))}
      </div>
      <Button asChild className={cn(primaryButtonClass, "h-10")}>
        <Link to="/admin/dues">Go to Dues Dashboard</Link>
      </Button>
    </div>
  );
};

export default PaymentResultActions;
