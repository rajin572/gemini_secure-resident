import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IVisitor } from "@/types";
import VisitorIdentityCell from "./VisitorIdentityCell";
import VisitorRowActions from "./VisitorRowActions";
import { VISITOR_LIST_LIMIT } from "./visitorConstants";

interface VisitorTableProps {
  data: IVisitor[];
  currentPage: number;
  setCurrentPage: (page: number) => void;
  total: number;
}

const columns: Column<IVisitor>[] = [
  {
    header: "Visitor",
    accessorKey: "full_name",
    cellClassName: "px-4 py-4 sm:px-6",
    render: (_, row) => <VisitorIdentityCell visitor={row} />,
  },
  {
    header: "Status",
    accessorKey: "status",
    width: "1%",
    cellClassName: "px-4 py-4 sm:px-6",
    render: (_, row) => <VisitorRowActions visitor={row} />,
  },
];

const VisitorTable = ({
  data,
  currentPage,
  setCurrentPage,
  total,
}: VisitorTableProps) => {
  return (
    <ReusableTable
      data={data}
      columns={columns}
      scroll={false}
      pagination={total > VISITOR_LIST_LIMIT}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      limit={VISITOR_LIST_LIMIT}
      total={total}
      headerClassName="hidden"
      rowClassName="border-slate-200 hover:bg-slate-50/70"
    />
  );
};

export default VisitorTable;
