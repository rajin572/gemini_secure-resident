import { useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/Components/ui/button";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import {
  FormInput,
  FormSelect,
  FormTextarea,
  ReuseableForm,
  SelectItem,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { FieldGroup } from "@/Components/ui/field";
import {
  lightInputClass,
  lightLabelClass,
  lightSelectContentClass,
  lightSelectTriggerClass,
  lightTextareaClass,
  outlineButtonClass,
  primaryButtonClass,
} from "@/Components/Dashboard/shared/formStyles";
import {
  electionNominationSchema,
  ElectionNominationFormValues,
} from "@/schemas/electionNomination";
import { useApplyForNominationMutation } from "@/redux/features/election/electionApi";
import { tryCatchWrapper } from "@/utils/tryCatchWrapper";
import { IElectionBallotPosition } from "@/types";

interface NominationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  electionId: number;
  positions: IElectionBallotPosition[];
}

const EMPTY_VALUES: ElectionNominationFormValues = {
  position_id: "",
  manifesto_points: [{ value: "" }],
  bio: "",
};

const NominationModal = ({
  open,
  onOpenChange,
  electionId,
  positions,
}: NominationModalProps) => {
  const [applyForNomination, { isLoading }] = useApplyForNominationMutation();
  const form = useForm<ElectionNominationFormValues>({
    resolver: zodResolver(electionNominationSchema),
    defaultValues: EMPTY_VALUES,
  });
  const points = useFieldArray({ control: form.control, name: "manifesto_points" });

  useEffect(() => {
    if (open) form.reset(EMPTY_VALUES);
  }, [open, form]);

  const handleSubmit = async (values: ElectionNominationFormValues) => {
    const formData = new FormData();
    formData.append("position_id", values.position_id);
    values.manifesto_points.forEach((point) =>
      formData.append("manifesto_points[]", point.value)
    );
    formData.append("bio", values.bio);

    const res = await tryCatchWrapper(
      applyForNomination,
      { params: { id: electionId }, body: formData },
      { toastLoadingMessage: "Submitting nomination..." }
    );
    if (res?.success) onOpenChange(false);
  };

  return (
    <ReusableModal
      open={open}
      onOpenChange={onOpenChange}
      maxWidth="sm:max-w-xl"
      className="rounded-2xl border-slate-200 bg-white p-5 text-black sm:p-6"
      closeButtonClassName="text-black"
      titleClassName="text-lg font-semibold text-black"
      title="Apply for Nomination"
      description={
        <span className="text-sm text-black">
          You can apply for one position in this election.
        </span>
      }
    >
      <ReuseableForm
        id="election-nomination-form"
        form={form}
        onSubmit={handleSubmit}
      >
        <FieldGroup className="gap-4">
          <FormSelect
            control={form.control}
            name="position_id"
            label="Position"
            labelClassName={lightLabelClass}
            placeholder="Select a position"
            triggerClassName={lightSelectTriggerClass}
            contentClassName={lightSelectContentClass}
          >
            {positions.map((position) => (
              <SelectItem key={position.id} value={String(position.id)}>
                <span className="capitalize">{position.title}</span>
              </SelectItem>
            ))}
          </FormSelect>

          <div className="space-y-2">
            <p className={lightLabelClass}>Manifesto Points</p>
            {points.fields.map((field, index) => (
              <div key={field.id} className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <FormInput
                    control={form.control}
                    name={`manifesto_points.${index}.value`}
                    placeholder={`Point ${index + 1}`}
                    inputClassName={lightInputClass}
                  />
                </div>
                {points.fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => points.remove(index)}
                    aria-label={`Remove point ${index + 1}`}
                    className="mt-3 cursor-pointer p-1 text-black transition-colors hover:text-[#e7000b]"
                  >
                    <Trash2 className="size-4" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => points.append({ value: "" })}
              className="inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-[#155dfc] hover:text-[#0f4fe0]"
            >
              <Plus className="size-4" />
              Add Point
            </button>
          </div>

          <FormTextarea
            control={form.control}
            name="bio"
            label="Bio"
            labelClassName={lightLabelClass}
            placeholder="Tell residents why you are standing for this position"
            rows={4}
            inputClassName={lightTextareaClass}
          />

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className={`${outlineButtonClass} sm:flex-1`}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className={`${primaryButtonClass} sm:flex-1`}
            >
              Submit Nomination
            </Button>
          </div>
        </FieldGroup>
      </ReuseableForm>
    </ReusableModal>
  );
};

export default NominationModal;
