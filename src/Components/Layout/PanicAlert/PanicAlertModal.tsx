import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  Mic,
  MicOff,
  Phone,
  Radio,
  ShieldAlert,
  Volume2,
} from "lucide-react";
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";
import { Button } from "@/Components/ui/button";
import { IPanicAlert, IPanicCoordinates } from "@/types";
import { toast } from "sonner";
import { usePanicAlert } from "@/context/PanicAlertContext";
import { getPanicHoldSeconds } from "@/utils/panicHoldSetting";
import { useGetMeQuery } from "@/redux/features/auth/authApi";
import {
  useTriggerPanicAlertMutation,
  useUpdatePanicTelemetryMutation,
} from "@/redux/features/panicAlert/panicAlertApi";
import tryCatchWrapper from "@/utils/tryCatchWrapper";
import { toFormData } from "@/utils/authCookies";
import {
  formatCoordinates,
  getCurrentCoordinates,
} from "@/utils/geolocation";

const getConfirmItems = (communityName: string, lotLabel: string) => [
  {
    icon: ShieldAlert,
    title: "Security Will Be Notified",
    description: `Your community security team at ${communityName} Gatehouse will be alerted immediately.`,
  },
  {
    icon: MapPin,
    title: "Your Live Location Will Be Shared",
    description: `Your real-time coordinates for ${lotLabel} will be sent to the patrol team.`,
  },
  {
    icon: Volume2,
    title: "Audio May Be Activated",
    description:
      "Audio may be recorded and streamed to the guardhouse to help assess the situation.",
  },
];

// A negative minimum rests the thumb a little way along the track at 0%.
const SLIDER_MIN = -14;

const PanicAlertModal = () => {
  const { isOpen, closePanicModal } = usePanicAlert();
  const [stage, setStage] = useState<"confirm" | "dispatched">("confirm");
  const [slideValue, setSlideValue] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isTriggering, setIsTriggering] = useState(false);
  const [alert, setAlert] = useState<IPanicAlert | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dispatchingRef = useRef(false);

  const { data: meData } = useGetMeQuery();
  const [triggerPanicAlert] = useTriggerPanicAlertMutation();
  const [updatePanicTelemetry, { isLoading: isUpdatingTelemetry }] =
    useUpdatePanicTelemetryMutation();

  const me = meData?.data;
  const residentName = [me?.first_name, me?.last_name].filter(Boolean).join(" ");
  const communityName = me?.resident?.community?.name ?? "Community";
  const lotNumber = alert?.lot_number ?? me?.resident?.lot_number;
  const lotLabel = lotNumber ? `Lot ${lotNumber}` : "your lot";

  useEffect(() => {
    if (!isOpen) {
      setStage("confirm");
      setSlideValue(0);
      setIsMuted(false);
      setIsHolding(false);
      setIsTriggering(false);
      setAlert(null);
      dispatchingRef.current = false;
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    }
  }, [isOpen]);

  const getCoordinates = async (): Promise<IPanicCoordinates | null> => {
    const coords = await getCurrentCoordinates();
    if (coords) return coords;
    const latitude = Number(me?.latitude);
    const longitude = Number(me?.longitude);
    return me?.latitude && me?.longitude && !isNaN(latitude) && !isNaN(longitude)
      ? { latitude, longitude }
      : null;
  };

  const handleDispatchAlert = async () => {
    if (dispatchingRef.current) return;
    dispatchingRef.current = true;
    setIsTriggering(true);

    const coords = await getCoordinates();
    const res = await tryCatchWrapper(
      triggerPanicAlert,
      { body: toFormData({ ...coords, is_audio_streaming: 1 }) },
      { toastLoadingMessage: "Broadcasting Panic Alert..." }
    );

    setIsTriggering(false);
    const newAlert: IPanicAlert | undefined = res?.data?.alert;
    if (res?.success && newAlert) {
      setAlert(newAlert);
      setIsMuted(newAlert.is_audio_muted);
      setStage("dispatched");
      return;
    }
    setSlideValue(0);
    dispatchingRef.current = false;
  };

  const handleToggleMute = async () => {
    if (!alert) return;
    const nextMuted = !isMuted;
    const coords = await getCoordinates();
    const res = await tryCatchWrapper(
      updatePanicTelemetry,
      {
        params: { id: alert.id },
        body: toFormData({
          _method: "PUT",
          ...coords,
          is_audio_muted: nextMuted ? 1 : 0,
          is_audio_streaming: alert.is_audio_streaming ? 1 : 0,
        }),
      },
      {
        toastLoadingMessage: nextMuted
          ? "Muting microphone..."
          : "Unmuting microphone...",
      }
    );
    const updated: IPanicAlert | undefined = res?.data;
    if (res?.success && updated) {
      setAlert(updated);
      setIsMuted(updated.is_audio_muted);
    }
  };

  const handleCallPatrol = () => {
    if (alert?.patrol_phone) {
      window.location.href = `tel:${alert.patrol_phone}`;
      return;
    }
    toast.info("A patrol unit has not been assigned yet. Security has your alert.");
  };

  const handleCancelActiveAlert = () => {
    toast.info(
      "Your alert is still active. Please contact the gatehouse to stand it down."
    );
    closePanicModal();
  };

  const handleSlideChange = (val: number) => {
    if (dispatchingRef.current) return;
    setSlideValue(Math.max(0, val));
    if (val >= 100) handleDispatchAlert();
  };

  const startHold = () => {
    if (dispatchingRef.current) return;
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    setIsHolding(true);
    holdTimerRef.current = setTimeout(() => {
      setIsHolding(false);
      handleDispatchAlert();
    }, getPanicHoldSeconds() * 1000);
  };

  const cancelHold = () => {
    setIsHolding(false);
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
  };

  const slideFill = ((slideValue - SLIDER_MIN) / (100 - SLIDER_MIN)) * 100;

  return (
    <ReusableModal
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closePanicModal();
      }}
      maxWidth="sm:max-w-[512px]"
      className="p-0 overflow-hidden bg-white text-black border-0 rounded-2xl shadow-2xl gap-0"
      headerClassName="p-0 space-y-0"
      bodyClassName="p-0"
      closeButtonClassName={
        stage === "dispatched"
          ? "hidden"
          : "text-white opacity-100 cursor-pointer top-8 right-8 [&_svg]:size-5"
      }
      title={
        stage === "confirm" ? (
          <div className="bg-[#e7000b] pl-6 pr-16 py-[22px] text-white flex items-center gap-3 text-left">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <ShieldAlert className="size-5 text-white" />
            </div>
            <div>
              <p className="text-xl font-bold leading-6">Panic Alert</p>
              <p className="text-sm font-normal text-white">
                Are you sure you want to send a Panic Alert?
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-[#e7000b] px-6 py-5 text-white text-left space-y-1.5">
            <div className="flex items-center justify-between gap-3 text-xs sm:text-[13px] font-bold tracking-wider">
              <span className="inline-flex items-center gap-1.5 uppercase">
                <span className="size-2 rounded-full bg-white animate-pulse" />
                LIVE ALERT BROADCASTING
              </span>
              <span className="font-mono text-sm font-medium">
                {alert?.eta_minutes != null
                  ? `ETA: ${alert.eta_minutes} mins`
                  : "ETA: pending"}
              </span>
            </div>
            <p className="text-xl font-bold leading-7">
              Security Dispatched to {lotLabel}
            </p>
            <p className="text-[13px] font-normal leading-5 text-white">
              {communityName} Gatehouse received coordinates &amp; resident
              ID.
            </p>
          </div>
        )
      }
    >
      {stage === "confirm" ? (
        <div className="p-5 sm:p-6 space-y-5 bg-white">
          <div className="rounded-xl border border-slate-200 divide-y divide-slate-200 bg-[#f8fafc]">
            {getConfirmItems(communityName, lotLabel).map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3 px-4 py-[18px]">
                  <Icon className="size-5 text-[#e7000b] shrink-0" />
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-black">
                      {item.title}
                    </p>
                    <p className="text-xs leading-4 text-black">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-red-200 bg-[#fef2f2] px-3.5 pt-3 pb-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-[#9f0712]">
              <span>Slide to Send Panic Alert</span>
              <span>{slideValue}%</span>
            </div>
            <input
              type="range"
              min={SLIDER_MIN}
              max={100}
              value={slideValue}
              onChange={(e) => handleSlideChange(Number(e.target.value))}
              aria-label="Slide to Send Panic Alert"
              style={{
                background: `linear-gradient(to right, #e7000b ${slideFill}%, #d4d4d4 ${slideFill}%)`,
              }}
              className="block h-2 w-full cursor-pointer appearance-none rounded-full [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#e7000b] [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#e7000b]"
            />
          </div>

          <div className="-mt-2 space-y-5">
            <Button
              type="button"
              onMouseDown={startHold}
              onMouseUp={cancelHold}
              onMouseLeave={cancelHold}
              onTouchStart={startHold}
              onTouchEnd={cancelHold}
              disabled={isTriggering}
              className="w-full h-11 rounded-lg bg-[#e7000b] hover:bg-[#c10007] text-white text-xs sm:text-sm font-semibold"
            >
              {isHolding || isTriggering
                ? "Broadcasting Emergency Alert..."
                : `Hold ${getPanicHoldSeconds()}s to Trigger Emergency Broadcast`}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={closePanicModal}
              className="w-full h-[42px] rounded-lg border-slate-300 bg-white hover:bg-slate-50 text-black text-sm font-semibold shadow-none"
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6 space-y-4 bg-white">
          <div className="rounded-xl border border-slate-200 p-4 grid grid-cols-2 gap-x-4 gap-y-3.5 bg-[#f8fafc]">
            <div>
              <p className="text-sm text-black">Responding Officer</p>
              <p className="text-sm font-bold text-black">
                {alert?.responding_officer || "Awaiting assignment"}
              </p>
            </div>
            <div>
              <p className="text-sm text-black">Assigned Unit</p>
              <p className="text-sm font-bold text-black">
                {alert?.patrol_unit || "Awaiting assignment"}
              </p>
            </div>
            <div>
              <p className="text-sm text-black">Live GPS Coordinates</p>
              <p className="text-xs font-mono font-bold text-black">
                {formatCoordinates(alert?.latitude, alert?.longitude)}
              </p>
            </div>
            <div>
              <p className="text-sm text-black">Resident / Lot</p>
              <p className="text-sm font-bold text-black">
                {[residentName, lotNumber && `Lot ${lotNumber}`]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3 bg-white">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#e7000b]">
                <Radio className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-black">
                  Live Audio Streaming to Guardhouse
                </p>
                <p className="text-xs text-black">
                  {isMuted
                    ? "Microphone muted locally"
                    : "Allows officers to access in real time"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleToggleMute}
              disabled={isUpdatingTelemetry}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-2 text-xs font-semibold text-[#e7000b] transition-colors cursor-pointer shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isMuted ? (
                <>
                  <MicOff className="size-3.5" />
                  <span>Unmute</span>
                </>
              ) : (
                <>
                  <Mic className="size-3.5" />
                  <span>Mute</span>
                </>
              )}
            </button>
          </div>

          <p className="text-center text-xs text-black">
            Emergency telemetry broadcast · {communityName} Response Net
          </p>

          <div className="flex flex-col gap-3 pt-2 min-[420px]:flex-row min-[420px]:items-center">
            <Button
              type="button"
              onClick={handleCallPatrol}
              className="h-10 rounded-lg bg-[#155dfc] hover:bg-[#0f4fe0] text-white text-sm font-semibold min-[420px]:flex-1"
            >
              <Phone className="size-4" />
              <span>Call Responding Patrol</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancelActiveAlert}
              className="h-10 px-4 rounded-lg border-slate-300 bg-white hover:bg-slate-50 text-black text-sm font-semibold shadow-none"
            >
              Cancel Alert
            </Button>
          </div>
        </div>
      )}
    </ReusableModal>
  );
};

export default PanicAlertModal;
