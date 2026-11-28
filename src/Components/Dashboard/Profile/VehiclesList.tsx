import { useState } from "react";
import { CarFront } from "lucide-react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IResidentVehicle } from "@/types";
import RowActions from "./RowActions";
// import { useDeleteVehicleMutation } from "@/redux/features/profile/profileApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface VehiclesListProps {
  vehicles: IResidentVehicle[];
  isFetching: boolean;
}

const VehiclesList = ({ vehicles, isFetching }: VehiclesListProps) => {
  const [vehicleToDelete, setVehicleToDelete] = useState<IResidentVehicle | null>(null);

  // TODO: wire to useDeleteVehicleMutation once the endpoint exists.
  // const [deleteVehicle] = useDeleteVehicleMutation();

  const handleDelete = async (_vehicle: IResidentVehicle) => {
    // const res = await tryCatchWrapper(
    //   deleteVehicle,
    //   { params: { id: _vehicle._id } },
    //   { toastLoadingMessage: "Removing vehicle..." }
    // );
    // if (res?.success) {
    //   setVehicleToDelete(null);
    // }
    setVehicleToDelete(null);
  };

  const columns: Column<IResidentVehicle>[] = [
    {
      header: "Vehicle",
      accessorKey: "model",
      cellClassName: "px-4 py-4 sm:px-6",
      render: (_, row) => (
        <div className="flex items-center gap-4">
          {row.imageUrl ? (
            <img
              src={row.imageUrl}
              alt={row.model}
              className="size-12 shrink-0 rounded-xl object-cover"
            />
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-black">
              <CarFront className="size-5" />
            </span>
          )}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-black">
              {`${row.model} (${row.color})`}
            </p>
            <p className="font-mono text-sm text-black">
              {row.licensePlate}
              <span className="mx-2">&middot;</span>
              {row.vehicleType}
            </p>
          </div>
        </div>
      ),
    },
    {
      header: "Actions",
      accessorKey: "_id",
      width: "1%",
      cellClassName: "px-4 py-4 sm:px-6",
      render: (_, row) => (
        <RowActions
          editTo={`/admin/profile/vehicles/${row._id}/edit`}
          onDelete={() => setVehicleToDelete(row)}
          label={row.model}
        />
      ),
    },
  ];

  return (
    <>
      <ReuseCard className="max-w-3xl overflow-hidden">
        {isFetching ? (
          <div className="flex justify-center py-16">
            <SpinLoader />
          </div>
        ) : (
          <ReusableTable
            data={vehicles}
            columns={columns}
            scroll={false}
            headerClassName="hidden"
            rowClassName="border-slate-200 hover:bg-slate-50/70"
          />
        )}
      </ReuseCard>
      <ConfirmModal<IResidentVehicle>
        open={vehicleToDelete !== null}
        onCancel={() => setVehicleToDelete(null)}
        currentRecord={vehicleToDelete}
        onConfirm={handleDelete}
        title="Remove Vehicle"
        description={`Are you sure you want to remove ${vehicleToDelete?.model ?? "this vehicle"} from your household?`}
        confirmText="Remove"
        cancelText="Cancel"
        variant="danger"
        iconPreset="delete"
        tone="light"
      />
    </>
  );
};

export default VehiclesList;
