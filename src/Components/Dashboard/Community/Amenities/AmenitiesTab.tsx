import { useState } from "react";
import {
  IAmenityBooking,
  IAmenityItem,
  ISavedPaymentCard,
  TAmenitySubTab,
} from "@/types";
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
  const [selectedAmenity, setSelectedAmenity] = useState<IAmenityItem>(
    amenities[0]
  );
  const [selectedBooking, setSelectedBooking] = useState<IAmenityBooking>(
    bookings[0]
  );
  const [scheduleDate, setScheduleDate] = useState<Date>(new Date(2026, 9, 28));
  const [scheduleSlotId, setScheduleSlotId] = useState<string | undefined>();
  const [scheduleGuests, setScheduleGuests] = useState<number>(50);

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
          setScreen("payment");
        }}
      />
    );
  }

  if (screen === "payment") {
    return (
      <AmenityPaymentView
        amenity={selectedAmenity}
        dateLabel={scheduleDate.toISOString().slice(0, 10)}
        guestsCount={scheduleGuests}
        cards={savedCards}
        onBack={() => setScreen("schedule")}
        onPaymentSuccess={() => {
          setSubTab("bookings");
          setScreen("list");
        }}
        onGenerateQr={() => setScreen("qrPass")}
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
    { label: `My Bookings (${bookings.length})`, value: "bookings" },
    { label: "Calendar View", value: "calendar" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Amenities
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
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
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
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
          bookings={bookings}
          onViewDetails={(booking) => {
            setSelectedBooking(booking);
            setScreen("bookingDetail");
          }}
          onBookNewAmenity={() => handleSwitchSubTab("all")}
        />
      )}

      {subTab === "calendar" && (
        <AmenityCalendarView
          bookings={bookings}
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
