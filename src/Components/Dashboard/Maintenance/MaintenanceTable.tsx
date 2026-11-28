import { useNavigate } from "react-router-dom";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import { IMaintenanceTicket } from "@/types";
import MaintenanceStatusTag from "./MaintenanceStatusTag";
import { MAINTENANCE_LIST_LIMIT } from "./maintenanceConstants";
import { formatTicketMeta } from "./maintenanceUtils";

interface MaintenanceTableProps {
  data: IMaintenanceTicket[];
  currentPage: number;
  setCurrentPage: (page: number) => void;
  total: number;
}

const columns: Column<IMaintenanceTicket>[] = [
  {
    header: "Request",
    accessorKey: "title",
    cellClassName: "px-4 py-4 sm:px-6",
    render: (_, row) => (
      <div className="min-w-0">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-mono text-xs font-semibold text-[#155dfc]">
            #{row.ticketCode}
          </span>
          <span className="text-[15px] font-semibold text-black">
            {row.title}
          </span>
        </p>
        <p className="mt-0.5 text-[13px] text-black">
          {formatTicketMeta(row)}
        </p>
      </div>
    ),
  },
  {
    header: "Status",
    accessorKey: "status",
    width: "1%",
    cellClassName: "px-4 py-4 sm:px-6",
    render: (_, row) => <MaintenanceStatusTag status={row.status} />,
  },
];

const MaintenanceTable = ({
  data,
  currentPage,
  setCurrentPage,
  total,
}: MaintenanceTableProps) => {
  const navigate = useNavigate();

  return (
    <ReusableTable
      data={data}
      columns={columns}
      scroll={false}
      pagination={total > MAINTENANCE_LIST_LIMIT}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      limit={MAINTENANCE_LIST_LIMIT}
      total={total}
      onRowClick={(row) => navigate(`/admin/maintenance/${row.ticketCode}`)}
      headerClassName="hidden"
      rowClassName="border-slate-200 hover:bg-slate-50/70"
    />
  );
};

export default MaintenanceTable;
