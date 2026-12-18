import { useState } from "react";
import { format } from "date-fns";
import {
  IAmenityBooking,
  IAmenityItem,
  ISavedPaymentCard,
  TAmenityPaymentMode,
  TAmenitySubTab,
} from "@/types";
import { AmenityBookingFormValues } from "@/schemas/community";
import { useBreadcrumbDetail } from "@/hooks/useBreadcrumbDetail";
import AmenitiesGridView from "./AmenitiesGridView";
import AmenityDetailView from "./AmenityDetailView";
import AmenityAvailabilityView from "./AmenityAvailabilityView";
import AmenityBookScheduleView from "./AmenityBookScheduleView";
import AmenityPaymentView from "./AmenityPaymentView";
import MyBookingsView from "./MyBookingsView";
import AmenityBookingDetailView from "./AmenityBookingDetailView";
import AmenityQrPassView from "./AmenityQrPassView";
import AmenityCalendarView from "./AmenityCalendarView";
import { cn } from "@/lib/utils";

type AmenitySubScreen =
  | "list"
  | "detail"
  | "availability"
  | "schedule"
  | "payment"
  | "bookingDetail"
  | "qrPass";

const SCREEN_BREADCRUMBS: Record<AmenitySubScreen, string | undefined> = {
  list: undefined,
  detail: "Amenity Details",
  availability: "Availability",
  schedule: "Book Schedule",
  payment: "Payment",
  bookingDetail: "Booking Details",
  qrPass: "QR Pass",
};

interface AmenitiesTabProps {
  amenities: IAmenityItem[];
  bookings: IAmenityBooking[];
  savedCards: ISavedPaymentCard[];
}

const AmenitiesTab = ({
  amenities,
  bookings,
  savedCards,
}: AmenitiesTabProps) => {
  const [subTab, setSubTab] = useState<TAmenitySubTab>("all");
  const [screen, setScreen] = useState<AmenitySubScreen>("list");
  // Local copy so a "Pay Later" reservation shows up in My Bookings until the
  // bookings API is wired in.
  const [bookingList, setBookingList] = useState<IAmenityBooking[]>(bookings);
  const [selectedAmenity, setSelectedAmenity] = useState<IAmenityItem>(
    amenities[0]
  );
  const [selectedBooking, setSelectedBooking] = useState<IAmenityBooking>(
    bookings.find((item) => item.accessCode) ?? bookings[0]
  );
  const [scheduleDate, setScheduleDate] = useState<Date>(new Date(2026, 9, 28));
  const [scheduleSlotId, setScheduleSlotId] = useState<string | undefined>();
  const [scheduleGuests, setScheduleGuests] = useState<number>(50);
  const [scheduleValues, setScheduleValues] =
    useState<AmenityBookingFormValues>();
  const [paymentMode, setPaymentMode] = useState<TAmenityPaymentMode>("online");
  // Set when paying a pending booking online from its detail screen.
  const [payingBooking, setPayingBooking] = useState<IAmenityBooking>();

  useBreadcrumbDetail(
    screen === "payment" && paymentMode === "office"
      ? "Payment · Pay Later"
      : SCREEN_BREADCRUMBS[screen]
  );

  const openPayment = (mode: TAmenityPaymentMode, booking?: IAmenityBooking) => {
    setPaymentMode(mode);
    setPayingBooking(booking);
    setScreen("payment");
  };

  const handleReservePayLater = (payByLabel: string) => {
    const slot = selectedAmenity.slots.find(
      (item) => item._id === scheduleValues?.slotId
    );
    const pendingBooking: IAmenityBooking = {
      _id: `booking-${Date.now()}`,
      accessCode: "",
      amenityId: selectedAmenity._id,
      amenityName: selectedAmenity.name,
      location: selectedAmenity.location,
      eventTitle: scheduleValues?.eventTitle ?? "",
      dateLabel: format(scheduleDate, "EEE, d MMM yyyy"),
      isoDate: format(scheduleDate, "yyyy-MM-dd"),
      timeLabel: slot?.timeRange ?? "",
      guestsCount: scheduleGuests,
      rentalCharge: selectedAmenity.feeAmount,
      securityBond: selectedAmenity.bondAmount,
      totalPaid: selectedAmenity.feeAmount + selectedAmenity.bondAmount,
      status: "Payment Pending",
      payByLabel,
    };
    setBookingList((prev) => [pendingBooking, ...prev]);
    setSelectedBooking(pendingBooking);
    setScreen("bookingDetail");
  };

  const handleSwitchSubTab = (next: TAmenitySubTab) => {
    setSubTab(next);
    setScreen("list");
  };

  if (screen === "detail") {
    return (
      <AmenityDetailView
        amenity={selectedAmenity}
        onBack={() => setScreen("list")}
        onViewCalendar={() => setScreen("availability")}
        onBookAmenity={() => setScreen("schedule")}
      />
    );
  }

  if (screen === "availability") {
    return (
      <AmenityAvailabilityView
        amenity={selectedAmenity}
        onBack={() => setScreen("detail")}
        onReserveSlot={(dateStr, slot) => {
          setScheduleDate(new Date(`${dateStr}T00:00:00`));
          setScheduleSlotId(slot._id);
          setScreen("schedule");
        }}
      />
    );
  }

  if (screen === "schedule") {
    return (
      <AmenityBookScheduleView
        amenity={selectedAmenity}
        initialDate={scheduleDate}
        initialSlotId={scheduleSlotId}
        onBack={() => setScreen("detail")}
        onChangeAmenity={() => setScreen("list")}
        onProceedToPayment={(values) => {
          setScheduleDate(values.reservationDate);
          setScheduleGuests(Number(values.attendees) || 50);
          setScheduleValues(values);
          openPayment("online");
        }}
      />
    );
  }

  if (screen === "payment") {
    const paymentAmenity = payingBooking
      ? amenities.find((item) => item._id === payingBooking.amenityId) ??
        selectedAmenity
      : selectedAmenity;
    return (
      <AmenityPaymentView
        key={payingBooking?._id ?? "new-booking"}
        amenity={paymentAmenity}
        eventDate={
          payingBooking
            ? new Date(`${payingBooking.isoDate}T00:00:00`)
            : scheduleDate
        }
        guestsCount={payingBooking?.guestsCount ?? scheduleGuests}
        cards={savedCards}
        initialMode={paymentMode}
        backLabel={payingBooking ? "Back to Booking Details" : undefined}
        onBack={() => setScreen(payingBooking ? "bookingDetail" : "schedule")}
        onModeChange={setPaymentMode}
        onPaymentSuccess={() => {
          if (payingBooking) {
            setBookingList((prev) =>
              prev.map((item) =>
                item._id === payingBooking._id
                  ? { ...item, status: "Upcoming", payByLabel: undefined }
                  : item
              )
            );
          }
          setSubTab("bookings");
          setScreen("list");
        }}
        onGenerateQr={() => setScreen("qrPass")}
        onReservePayLater={handleReservePayLater}
      />
    );
  }

  if (screen === "bookingDetail") {
    return (
      <AmenityBookingDetailView
        booking={selectedBooking}
        onBack={() => {
          setSubTab("bookings");
          setScreen("list");
        }}
        onShowQrPass={() => setScreen("qrPass")}
        onPayOnline={() => openPayment("online", selectedBooking)}
        onCancelled={() => {
          setSubTab("bookings");
          setScreen("list");
        }}
      />
    );
  }

  if (screen === "qrPass") {
    return (
      <AmenityQrPassView
        booking={selectedBooking}
        onBack={() => setScreen("bookingDetail")}
        onDone={() => setScreen("bookingDetail")}
      />
    );
  }

  const subTabs: Array<{ label: string; value: TAmenitySubTab }> = [
    { label: "All Amenities", value: "all" },
    { label: `My Bookings (${bookingList.length})`, value: "bookings" },
    { label: "Calendar View", value: "calendar" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-black">
            Amenities
          </h2>
          <p className="text-xs text-black mt-0.5">
            You can browse, book, or track your amenity bookings.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 self-start sm:self-auto rounded-lg bg-slate-100/90 p-1">
          {subTabs.map((item) => {
            const isActive = subTab === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => handleSwitchSubTab(item.value)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap",
                  isActive
                    ? "bg-white text-black shadow-2xs"
                    : "text-black hover:text-black"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {subTab === "all" && (
        <AmenitiesGridView
          amenities={amenities}
          onViewDetails={(amenity) => {
            setSelectedAmenity(amenity);
            setScreen("detail");
          }}
          onReserveSlot={(amenity) => {
            setSelectedAmenity(amenity);
            setScreen("schedule");
          }}
        />
      )}

      {subTab === "bookings" && (
        <MyBookingsView
          bookings={bookingList}
          onViewDetails={(booking) => {
            setSelectedBooking(booking);
            setScreen("bookingDetail");
          }}
          onBookNewAmenity={() => handleSwitchSubTab("all")}
        />
      )}

      {subTab === "calendar" && (
        <AmenityCalendarView
          bookings={bookingList}
          onViewDetails={(booking) => {
            setSelectedBooking(booking);
            setScreen("bookingDetail");
          }}
        />
      )}
    </div>
  );
};

export default AmenitiesTab;
