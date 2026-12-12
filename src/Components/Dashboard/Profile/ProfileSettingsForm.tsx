import { useEffect } from "react";
import { RefreshCw } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/Components/ui/button";
import {
  FormSwitch,
  ReuseableForm,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { AppSettingsFormValues } from "@/schemas/profile";
import { PanicHoldSeconds } from "@/types";
import {
  getPanicHoldSeconds,
  setPanicHoldSeconds,
} from "@/utils/panicHoldSetting";
import SettingsChoiceField from "./SettingsChoiceField";
import { SettingRow, SettingsSection } from "./SettingsSection";
import { PANIC_HOLD_OPTIONS } from "./profileConstants";

const SWITCH_CLASS =
  "h-7 w-12 data-[state=checked]:bg-[#155dfc] data-[state=unchecked]:bg-slate-300 [&_[data-slot=switch-thumb]]:size-6 [&_[data-slot=switch-thumb]]:bg-white";

// Settings have no backend: the panic hold duration is a device preference kept in localStorage.
const ProfileSettingsForm = () => {
  const form = useForm<AppSettingsFormValues>({
    defaultValues: {
      panicHoldSeconds: getPanicHoldSeconds(),
      offlineSyncEnabled: false,
    },
  });
  const panicHoldSeconds = form.watch("panicHoldSeconds");

  useEffect(() => {
    setPanicHoldSeconds(panicHoldSeconds as PanicHoldSeconds);
  }, [panicHoldSeconds]);

  return (
    <ReuseableForm form={form} id="profile-settings-form" className="max-w-3xl space-y-4">
      <SettingsSection title="Security & Authentication">
        <SettingRow
          title="Emergency Panic Hold Duration"
          description={`${panicHoldSeconds} Seconds (Prevents accidental triggers)`}
        >
          <SettingsChoiceField
            control={form.control}
            name="panicHoldSeconds"
            options={PANIC_HOLD_OPTIONS}
          />
        </SettingRow>
      </SettingsSection>

      <SettingsSection title="Offline Resilience Simulator">
        <SettingRow
          title="Sync Offline Data"
          description="Test pass creation and offline incident reporting"
        >
          <FormSwitch
            control={form.control}
            name="offlineSyncEnabled"
            switchClassName={SWITCH_CLASS}
          />
        </SettingRow>
        <SettingRow title="Last Sync Time: Just now" compact>
          <Button
            type="button"
            variant="outline"
            className="h-9 rounded-md border-slate-200 bg-white px-4 text-sm font-medium text-black shadow-none hover:bg-slate-50 hover:text-black"
          >
            <RefreshCw className="size-4" />
            <span>Force Sync</span>
          </Button>
        </SettingRow>
      </SettingsSection>
    </ReuseableForm>
  );
};

export default ProfileSettingsForm;
