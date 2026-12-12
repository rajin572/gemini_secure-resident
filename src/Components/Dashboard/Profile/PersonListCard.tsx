import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import InitialsAvatar from "@/Components/Dashboard/shared/InitialsAvatar";
import RowActions from "./RowActions";

export interface IPersonRow {
  id: number;
  name: string;
  relation: string;
  phone: string;
  avatarUrl?: string;
}

interface PersonListCardProps {
  data: IPersonRow[];
  isFetching: boolean;
  getEditPath: (row: IPersonRow) => string;
  onDelete: (row: IPersonRow) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
  emptyText: string;
}

const PersonListCard = ({
  data,
  isFetching,
  getEditPath,
  onDelete,
  currentPage,
  setCurrentPage,
  limit,
  total,
  emptyText,
}: PersonListCardProps) => {
  const columns: Column<IPersonRow>[] = [
    {
      header: "Person",
      accessorKey: "name",
      cellClassName: "px-4 py-4 sm:px-6",
      render: (_, row) => {
        const fullName = row.name;
        return (
          <div className="flex items-center gap-4">
            <InitialsAvatar name={fullName} imageUrl={row.avatarUrl} />
            <div className="min-w-0">
              <p className="flex flex-wrap items-baseline gap-x-1.5">
                <span className="text-sm font-semibold text-black">
                  {fullName}
                </span>
                <span className="text-xs text-[#155dfc]">
                  {`· ${row.relation}`}
                </span>
              </p>
              <p className="font-mono text-sm text-black">{row.phone}</p>
            </div>
          </div>
        );
      },
    },
    {
      header: "Actions",
      accessorKey: "id",
      width: "1%",
      cellClassName: "px-4 py-4 sm:px-6",
      render: (_, row) => (
        <RowActions
          editTo={getEditPath(row)}
          onDelete={() => onDelete(row)}
          label={row.name}
        />
      ),
    },
  ];

  return (
    <ReuseCard className="max-w-3xl overflow-hidden">
      {isFetching ? (
        <div className="flex justify-center py-16">
          <SpinLoader />
        </div>
      ) : data.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-500">{emptyText}</div>
      ) : (
        <ReusableTable
          data={data}
          columns={columns}
          scroll={false}
          headerClassName="hidden"
          rowClassName="border-slate-200 hover:bg-slate-50/70"
          pagination={total > limit}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          limit={limit}
          total={total}
        />
      )}
    </ReuseCard>
  );
};

export default PersonListCard;
