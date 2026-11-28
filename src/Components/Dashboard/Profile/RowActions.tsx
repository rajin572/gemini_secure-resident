import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";

interface RowActionsProps {
  editTo: string;
  onDelete: () => void;
  label: string;
}

const RowActions = ({ editTo, onDelete, label }: RowActionsProps) => {
  return (
    <div className="flex items-center gap-2">
      <Button
        asChild
        variant="outline"
        size="icon"
        className="size-9 rounded-md border-slate-200 bg-white text-black shadow-none hover:bg-slate-50 hover:text-black"
      >
        <Link to={editTo} aria-label={`Edit ${label}`}>
          <Pencil className="size-4" />
        </Link>
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label={`Delete ${label}`}
        onClick={onDelete}
        className="size-9 rounded-md border-red-200 bg-red-50 text-red-600 shadow-none hover:bg-red-100 hover:text-red-600"
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
};

export default RowActions;
