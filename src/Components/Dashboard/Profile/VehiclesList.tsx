import { useState } from "react";
import { CarFront } from "lucide-react";
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";
import AttachmentThumbnails from "@/Components/ui/CustomUi/AttachmentViewer/AttachmentThumbnails";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import { IVehicle } from "@/types";
import { useDeleteVehicleMutation } from "@/redux/features/profile/profileApi";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import RowActions from "./RowActions";
import { getUploadedImageUrl } from "./profileUtils";

interface VehiclesListProps {
  vehicles: IVehicle[];
  isFetching: boolean;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  limit: number;
  total: number;
}

const VehiclesList = ({
  vehicles,
  isFetching,
  currentPage,
  setCurrentPage,
  limit,
  total,
}: VehiclesListProps) => {
  const [vehicleToDelete, setVehicleToDelete] = useState<IVehicle | null>(null);
  const [deleteVehicle] = useDeleteVehicleMutation();

  const handleDelete = async (vehicle: IVehicle) => {
    const res = await tryCatchWrapper(
      deleteVehicle,
      { params: { id: vehicle.id } },
      { toastLoadingMessage: "Removing vehicle..." },
    );
    if (res?.success) {
      setVehicleToDelete(null);
    }
  };

  const columns: Column<IVehicle>[] = [
    {
      header: "Vehicle",
      accessorKey: "make_and_model",
      cellClassName: "px-4 py-4 sm:px-6",
      render: (_, row) => {
        const imageUrl = getUploadedImageUrl(row.attachment);
        return (
          <div className="flex items-center gap-4">
            {imageUrl ? (
              <AttachmentThumbnails
                files={[imageUrl]}
                thumbClassName="size-12 rounded-xl border-0"
              />
            ) : (
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-black">
                <CarFront className="size-5" />
              </span>
            )}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-black">
                {`${row.make_and_model} (${row.color})`}
              </p>
              <p className="font-mono text-sm text-black">
                {row.license_plate}
                <span className="mx-2">&middot;</span>
                {row.vehicle_type}
              </p>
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
          editTo={`/admin/profile/vehicles/${row.id}/edit`}
          onDelete={() => setVehicleToDelete(row)}
          label={row.make_and_model}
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
        ) : vehicles.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            No vehicles registered yet.
          </div>
        ) : (
          <ReusableTable
            data={vehicles}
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
      <ConfirmModal<IVehicle>
        open={vehicleToDelete !== null}
        onCancel={() => setVehicleToDelete(null)}
        currentRecord={vehicleToDelete}
        onConfirm={handleDelete}
        title="Remove Vehicle"
        description={`Are you sure you want to remove ${vehicleToDelete?.make_and_model ?? "this vehicle"} from your household?`}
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
