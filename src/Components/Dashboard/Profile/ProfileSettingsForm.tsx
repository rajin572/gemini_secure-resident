import { useEffect } from "react";
import { Fingerprint, RefreshCw } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/Components/ui/button";
import {
  FormSwitch,
  ReuseableForm,
} from "@/Components/ui/CustomUi/ReuseForm/Form";
import { AppSettingsFormValues } from "@/schemas/profile";
import { IAppSettings } from "@/types";
import SettingsChoiceField from "./SettingsChoiceField";
import { SettingRow, SettingsSection } from "./SettingsSection";
import { CURRENCY_OPTIONS, PANIC_HOLD_OPTIONS } from "./profileConstants";
// import { useForceOfflineSyncMutation, useUpdateAppSettingsMutation } from "@/redux/features/profile/profileApi";
// import { tryCatchWrapper } from "@/utils/tryCatchWrapper";

interface ProfileSettingsFormProps {
  settings: IAppSettings;
}

const SWITCH_CLASS =
  "h-7 w-12 data-[state=checked]:bg-[#155dfc] data-[state=unchecked]:bg-slate-300 [&_[data-slot=switch-thumb]]:size-6 [&_[data-slot=switch-thumb]]:bg-white";

const ProfileSettingsForm = ({ settings }: ProfileSettingsFormProps) => {
  const form = useForm<AppSettingsFormValues>({
    defaultValues: {
      biometricEnabled: settings.biometricEnabled,
      panicHoldSeconds: settings.panicHoldSeconds,
      currency: settings.currency,
      offlineSyncEnabled: settings.offlineSyncEnabled,
    },
  });

  // TODO: wire to useUpdateAppSettingsMutation and useForceOfflineSyncMutation once the endpoints exist.
  // const [updateSettings] = useUpdateAppSettingsMutation();
  // const [forceSync] = useForceOfflineSyncMutation();

  const handleSettingChange = async (_values: Partial<AppSettingsFormValues>) => {
    // await tryCatchWrapper(
    //   updateSettings,
    //   { body: _values },
    //   { toastLoadingMessage: "Saving setting..." }
    // );
  };

  const handleForceSync = async () => {
    // await tryCatchWrapper(forceSync, undefined, {
    //   toastLoadingMessage: "Syncing offline data...",
    // });
  };

  useEffect(() => {
    const subscription = form.watch((values, { name }) => {
      if (name) handleSettingChange({ [name]: values[name] });
    });
    return () => subscription.unsubscribe();
  }, [form]);

  return (
    <ReuseableForm form={form} id="profile-settings-form" className="max-w-3xl space-y-4">
      <SettingsSection title="Security & Authentication">
        <SettingRow
          title="Biometric Sign In (Face ID)"
          description="Quick authentication via device secure enclave"
          icon={<Fingerprint className="size-5 shrink-0 text-[#155dfc]" />}
        >
          <FormSwitch
            control={form.control}
            name="biometricEnabled"
            switchClassName={SWITCH_CLASS}
          />
        </SettingRow>
        <SettingRow
          title="Emergency Panic Hold Duration"
          description="2.5 Seconds (Prevents accidental triggers)"
        >
          <SettingsChoiceField
            control={form.control}
            name="panicHoldSeconds"
            options={PANIC_HOLD_OPTIONS}
            variant="chips"
          />
        </SettingRow>
        <SettingRow
          title="Display Currency"
          description="Jamaican Dollars (JMD) or US Dollars (USD)"
        >
          <SettingsChoiceField
            control={form.control}
            name="currency"
            options={CURRENCY_OPTIONS}
            variant="segmented"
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
        <SettingRow title={`Last Sync Time: ${settings.lastSyncLabel}`} compact>
          <Button
            type="button"
            variant="outline"
            onClick={handleForceSync}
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
