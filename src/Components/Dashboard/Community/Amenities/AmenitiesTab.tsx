import { useState } from "react";
import { IAmenity, IAmenityBooking, TAmenitySubTab } from "@/types";
import { AmenityBookingFormValues } from "@/schemas/community";
import { useBreadcrumbDetail } from "@/hooks/useBreadcrumbDetail";
import useCommunityId from "@/hooks/useCommunityId";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import {
  useGetAmenitiesQuery,
  useGetMyAmenityBookingsQuery,
} from "@/redux/features/amenity/amenityApi";
import AmenitiesGridView from "./AmenitiesGridView";
import AmenityDetailView from "./AmenityDetailView";
import AmenityAvailabilityView from "./AmenityAvailabilityView";
import AmenityBookScheduleView from "./AmenityBookScheduleView";
import AmenityPaymentView from "./AmenityPaymentView";
import MyBookingsView from "./MyBookingsView";
import AmenityBookingDetailView from "./AmenityBookingDetailView";
import AmenityQrPassView from "./AmenityQrPassView";
import AmenityCalendarView from "./AmenityCalendarView";
import {
  AMENITY_LIST_ARGS,
  MY_BOOKINGS_ARGS,
  parseIsoDay,
} from "./amenityUtils";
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
  detail: "Facility Detail",
  availability: "Availability",
  schedule: "Book Schedule",
  payment: "Payment",
  bookingDetail: "Booking Details",
  qrPass: "QR Pass",
};

const SUB_TAB_BREADCRUMBS: Record<TAmenitySubTab, string | undefined> = {
  all: undefined,
  bookings: "My Bookings",
  calendar: "Calendar",
};

const AmenitiesTab = () => {
  const communityId = useCommunityId();
  const [subTab, setSubTab] = useState<TAmenitySubTab>("all");
  const [screen, setScreen] = useState<AmenitySubScreen>("list");
  const [selectedAmenity, setSelectedAmenity] = useState<IAmenity>();
  const [scheduleInitial, setScheduleInitial] =
    useState<Partial<AmenityBookingFormValues>>();
  const [scheduleValues, setScheduleValues] =
    useState<AmenityBookingFormValues>();
  const [selectedBookingId, setSelectedBookingId] = useState<number>();
  const [selectedListBooking, setSelectedListBooking] =
    useState<IAmenityBooking>();
  const [qrBooking, setQrBooking] = useState<IAmenityBooking>();

  const { data: amenityData, isFetching: isAmenitiesFetching } =
    useGetAmenitiesQuery(
      { community_id: communityId ?? 0, ...AMENITY_LIST_ARGS },
      { skip: !communityId, refetchOnMountOrArgChange: true }
    );
  const { data: bookingData, isFetching: isBookingsFetching } =
    useGetMyAmenityBookingsQuery(MY_BOOKINGS_ARGS, {
      refetchOnMountOrArgChange: true,
    });

  const amenities = amenityData?.data?.data ?? [];
  const bookings = bookingData?.data?.data ?? [];
  const bookingsTotal = bookingData?.data?.total ?? 0;

  useBreadcrumbDetail(
    screen === "list"
      ? SUB_TAB_BREADCRUMBS[subTab]
      : SCREEN_BREADCRUMBS[screen]
  );

  const goToList = (next: TAmenitySubTab) => {
    setSubTab(next);
    setScreen("list");
  };

  const openSchedule = (
    amenity: IAmenity,
    initial?: Partial<AmenityBookingFormValues>
  ) => {
    setSelectedAmenity(amenity);
    setScheduleInitial(initial);
    setScreen("schedule");
  };

  const openBooking = (booking: IAmenityBooking) => {
    setSelectedListBooking(booking);
    setSelectedBookingId(booking.id);
    setScreen("bookingDetail");
  };

  if (screen === "detail" && selectedAmenity) {
    return (
      <AmenityDetailView
        amenity={selectedAmenity}
        onBack={() => setScreen("list")}
        onViewCalendar={() => setScreen("availability")}
        onBookAmenity={() => openSchedule(selectedAmenity)}
      />
    );
  }

  if (screen === "availability" && selectedAmenity) {
    return (
      <AmenityAvailabilityView
        amenity={selectedAmenity}
        onBack={() => setScreen("detail")}
        onReserveSlot={(isoDay, slot) =>
          openSchedule(selectedAmenity, {
            reservationDate: parseIsoDay(isoDay),
            slotName: slot.slot_name,
          })
        }
      />
    );
  }

  if (screen === "schedule" && selectedAmenity) {
    return (
      <AmenityBookScheduleView
        amenity={selectedAmenity}
        initialValues={scheduleValues ?? scheduleInitial}
        onBack={() => {
          setScheduleValues(undefined);
          setScreen("detail");
        }}
        onChangeAmenity={() => {
          setScheduleValues(undefined);
          goToList("all");
        }}
        onProceedToPayment={(values) => {
          setScheduleValues(values);
          setScreen("payment");
        }}
      />
    );
  }

  if (screen === "payment" && selectedAmenity && scheduleValues) {
    return (
      <AmenityPaymentView
        amenity={selectedAmenity}
        schedule={scheduleValues}
        onBack={() => setScreen("schedule")}
        onBooked={(bookingId) => {
          setScheduleValues(undefined);
          if (bookingId) {
            setSelectedListBooking(undefined);
            setSelectedBookingId(bookingId);
            setScreen("bookingDetail");
          } else {
            goToList("bookings");
          }
        }}
      />
    );
  }

  if (screen === "bookingDetail" && selectedBookingId) {
    return (
      <AmenityBookingDetailView
        bookingId={selectedBookingId}
        listBooking={selectedListBooking}
        onBack={() => goToList("bookings")}
        onShowQrPass={(booking) => {
          setQrBooking(booking);
          setScreen("qrPass");
        }}
        onCancelled={() => goToList("bookings")}
      />
    );
  }

  if (screen === "qrPass" && qrBooking) {
    return (
      <AmenityQrPassView
        booking={qrBooking}
        onBack={() => setScreen("bookingDetail")}
        onDone={() => setScreen("bookingDetail")}
      />
    );
  }

  const subTabs: Array<{ label: string; value: TAmenitySubTab }> = [
    { label: "All Amenities", value: "all" },
    { label: `My Bookings (${bookingsTotal})`, value: "bookings" },
    { label: "Calendar View", value: "calendar" },
  ];
  const isListLoading =
    subTab === "bookings"
      ? isBookingsFetching && !bookingData
      : (isAmenitiesFetching || !communityId) && !amenityData;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Amenities</h2>
          <p className="mt-0.5 text-sm text-slate-600">
            You can browse, book, or track your amenity bookings.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 self-start sm:self-auto">
          {subTabs.map((item) => {
            const isActive = subTab === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => goToList(item.value)}
                className={cn(
                  "rounded-md px-3 py-1.5 font-medium text-slate-900 transition-colors cursor-pointer whitespace-nowrap",
                  isActive
                    ? "bg-white text-sm shadow-xs"
                    : "text-xs hover:bg-white/60"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {isListLoading ? (
        <div className="py-20 flex justify-center">
          <SpinLoader />
        </div>
      ) : (
        <>
          {subTab === "all" && (
            <AmenitiesGridView
              amenities={amenities}
              onViewDetails={(amenity) => {
                setSelectedAmenity(amenity);
                setScreen("detail");
              }}
              onReserveSlot={(amenity) => openSchedule(amenity)}
            />
          )}

          {subTab === "bookings" && (
            <MyBookingsView
              bookings={bookings}
              onViewDetails={openBooking}
              onBookNewAmenity={() => goToList("all")}
            />
          )}

          {subTab === "calendar" && (
            <AmenityCalendarView
              amenities={amenities}
              onViewDetails={openBooking}
            />
          )}
        </>
      )}
    </div>
  );
};

export default AmenitiesTab;
