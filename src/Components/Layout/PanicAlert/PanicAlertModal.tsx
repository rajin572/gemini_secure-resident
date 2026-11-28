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
import { IPanicAlertDispatchData } from "@/types";
import { toast } from "sonner";
import { usePanicAlert } from "@/context/PanicAlertContext";
// import {
//   useCancelPanicAlertMutation,
//   useTriggerPanicAlertMutation,
// } from "@/redux/features/dashboard/dashboardApi";
// import tryCatchWrapper from "@/utils/tryCatchWrapper";

const CONFIRM_ITEMS = [
  {
    icon: ShieldAlert,
    title: "Security Will Be Notified",
    description:
      "Your community security team at Phoenix Park Gatehouse will be alerted immediately.",
  },
  {
    icon: MapPin,
    title: "Your Live Location Will Be Shared",
    description:
      "Your real-time coordinates for Lot 125 will be sent to the patrol team.",
  },
  {
    icon: Volume2,
    title: "Audio May Be Activated",
    description:
      "Audio may be recorded and streamed to the guardhouse to help assess the situation.",
  },
] as const;

const DUMMY_DISPATCH: IPanicAlertDispatchData = {
  _id: "panic-125",
  etaLabel: "ETA: 2 mins",
  respondingOfficer: "Officer D. Bailey",
  assignedUnit: "Patrol Unit #2",
  coordinates: "17.9564° N, 76.8789° W",
  residentLabel: "Jhon Doe · Lot 125",
  audioStreaming: true,
};

const PanicAlertModal = () => {
  const { isOpen, closePanicModal } = usePanicAlert();
  const [stage, setStage] = useState<"confirm" | "dispatched">("confirm");
  const [slideValue, setSlideValue] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // TODO: wire to useTriggerPanicAlertMutation & useCancelPanicAlertMutation once endpoints exist.
  // const [triggerPanicAlert] = useTriggerPanicAlertMutation();
  // const [cancelPanicAlert] = useCancelPanicAlertMutation();

  useEffect(() => {
    if (!isOpen) {
      setStage("confirm");
      setSlideValue(0);
      setIsMuted(false);
      setIsHolding(false);
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    }
  }, [isOpen]);

  const handleDispatchAlert = async () => {
    // const res = await tryCatchWrapper(
    //   triggerPanicAlert,
    //   {
    //     body: {
    //       lotNumber: "Lot 125",
    //       coordinates: "17.9564° N, 76.8789° W",
    //       audioEnabled: true,
    //     },
    //   },
    //   { toastLoadingMessage: "Broadcasting Panic Alert..." }
    // );
    // if (res?.success) {
    //   setStage("dispatched");
    // }
    setStage("dispatched");
  };

  const handleCancelActiveAlert = async () => {
    // await tryCatchWrapper(
    //   cancelPanicAlert,
    //   { params: { id: DUMMY_DISPATCH._id } },
    //   { toastLoadingMessage: "Cancelling alert..." }
    // );
    closePanicModal();
  };

  const handleSlideChange = (val: number) => {
    setSlideValue(val);
    if (val >= 95) {
      setSlideValue(100);
      handleDispatchAlert();
    }
  };

  const startHold = () => {
    setIsHolding(true);
    holdTimerRef.current = setTimeout(() => {
      setIsHolding(false);
      handleDispatchAlert();
    }, 600);
  };

  const cancelHold = () => {
    setIsHolding(false);
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
  };

  return (
    <ReusableModal
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closePanicModal();
      }}
      maxWidth="sm:max-w-[460px]"
      className="p-0 overflow-hidden bg-white text-black border-0 rounded-2xl shadow-2xl gap-0"
      headerClassName="p-0 space-y-0"
      bodyClassName="p-0"
      closeButtonClassName={
        stage === "dispatched"
          ? "hidden"
          : "text-white opacity-90 hover:opacity-100 top-5 right-5"
      }
      title={
        stage === "confirm" ? (
          <div className="bg-[#eb0000] px-6 py-4 text-white flex items-center gap-3.5 text-left">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <ShieldAlert className="size-5 text-white" />
            </div>
            <div>
              <p className="text-base font-bold leading-tight">Panic Alert</p>
              <p className="text-xs font-normal text-white/90 mt-0.5">
                Are you sure you want to send a Panic Alert?
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-[#eb0000] px-6 py-4 text-white text-left space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider">
              <span className="inline-flex items-center gap-1.5 uppercase">
                <span className="size-2 rounded-full bg-white animate-pulse" />
                LIVE ALERT BROADCASTING
              </span>
              <span className="font-medium">{DUMMY_DISPATCH.etaLabel}</span>
            </div>
            <p className="text-lg font-bold leading-tight">
              Security Dispatched to Lot 125
            </p>
            <p className="text-xs font-normal text-white/90">
              Phoenix Park Gatehouse received coordinates &amp; resident ID.
            </p>
          </div>
        )
      }
    >
      {stage === "confirm" ? (
        <div className="p-5 sm:p-6 space-y-4 bg-white">
          <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 bg-white">
            {CONFIRM_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3 p-3.5">
                  <Icon className="size-4 text-[#eb0000] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="text-xs sm:text-[13px] font-semibold text-black">
                      {item.title}
                    </p>
                    <p className="text-[11px] leading-relaxed text-black">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-red-200 bg-[#fff5f5] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#dc2626]">
              <span>Slide to Send Panic Alert</span>
              <span>{slideValue}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={slideValue}
              onChange={(e) => handleSlideChange(Number(e.target.value))}
              aria-label="Slide to Send Panic Alert"
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-red-200 accent-[#eb0000]"
            />
          </div>

          <div className="space-y-2.5">
            <Button
              type="button"
              onMouseDown={startHold}
              onMouseUp={cancelHold}
              onMouseLeave={cancelHold}
              onTouchStart={startHold}
              onTouchEnd={cancelHold}
              onClick={handleDispatchAlert}
              className="w-full h-11 rounded-xl bg-[#eb0000] hover:bg-[#d10000] text-white text-xs sm:text-sm font-semibold"
            >
              {isHolding
                ? "Broadcasting Emergency Alert..."
                : "Hold 2.5s to Trigger Emergency Broadcast"}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={closePanicModal}
              className="w-full h-10 rounded-xl border-slate-200 bg-white hover:bg-slate-50 text-black text-xs sm:text-sm font-semibold"
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6 space-y-4 bg-white">
          <div className="rounded-xl border border-slate-200 p-4 grid grid-cols-2 gap-4 bg-white">
            <div>
              <p className="text-[11px] text-black">Responding Officer</p>
              <p className="text-xs sm:text-[13px] font-bold text-black mt-0.5">
                {DUMMY_DISPATCH.respondingOfficer}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-black">Assigned Unit</p>
              <p className="text-xs sm:text-[13px] font-bold text-black mt-0.5">
                {DUMMY_DISPATCH.assignedUnit}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-black">Live GPS Coordinates</p>
              <p className="text-xs font-mono font-semibold text-black mt-0.5">
                {DUMMY_DISPATCH.coordinates}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-black">Resident / Lot</p>
              <p className="text-xs sm:text-[13px] font-bold text-black mt-0.5">
                {DUMMY_DISPATCH.residentLabel}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-3 bg-white">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-red-50 border border-red-100 text-[#eb0000]">
                <Radio className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-[13px] font-bold text-black truncate">
                  Live Audio Streaming to Guardhouse
                </p>
                <p className="text-[11px] text-black truncate">
                  {isMuted
                    ? "Microphone muted locally"
                    : "Allows officers to access in real time"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white hover:bg-red-50 px-3 py-1.5 text-xs font-semibold text-[#eb0000] transition-colors cursor-pointer shrink-0"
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

          <p className="text-center text-[11px] text-black">
            Emergency telemetry broadcast · Phoenix Park Village Response Net
          </p>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              onClick={() =>
                toast.info("Dialing Phoenix Park Gatehouse Dispatch...")
              }
              className="flex-1 h-10 rounded-xl bg-[#0d5ef4] hover:bg-[#0b52d6] text-white text-xs sm:text-sm font-semibold"
            >
              <Phone className="size-4" />
              <span>Call Responding Patrol</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancelActiveAlert}
              className="h-10 px-4 rounded-xl border-slate-200 bg-white hover:bg-slate-50 text-black text-xs sm:text-sm font-semibold"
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
