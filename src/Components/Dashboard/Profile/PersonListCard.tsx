import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import InitialsAvatar from "@/Components/Dashboard/shared/InitialsAvatar";
import RowActions from "./RowActions";

export interface IPersonRow {
  _id: string;
  firstName: string;
  lastName: string;
  relation: string;
  phone: string;
  avatarUrl?: string;
}

interface PersonListCardProps<T extends IPersonRow> {
  data: T[];
  isFetching: boolean;
  getEditPath: (row: T) => string;
  onDelete: (row: T) => void;
}

const PersonListCard = <T extends IPersonRow>({
  data,
  isFetching,
  getEditPath,
  onDelete,
}: PersonListCardProps<T>) => {
  const columns: Column<T>[] = [
    {
      header: "Person",
      accessorKey: "firstName",
      cellClassName: "px-4 py-4 sm:px-6",
      render: (_, row) => {
        const fullName = `${row.firstName} ${row.lastName}`;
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
      accessorKey: "_id",
      width: "1%",
      cellClassName: "px-4 py-4 sm:px-6",
      render: (_, row) => (
        <RowActions
          editTo={getEditPath(row)}
          onDelete={() => onDelete(row)}
          label={`${row.firstName} ${row.lastName}`}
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
      ) : (
        <ReusableTable
          data={data}
          columns={columns}
          scroll={false}
          headerClassName="hidden"
          rowClassName="border-slate-200 hover:bg-slate-50/70"
        />
      )}
    </ReuseCard>
  );
};

export default PersonListCard;
