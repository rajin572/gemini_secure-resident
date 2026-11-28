import { RouteObject } from "react-router-dom";
import OverviewPage from "@/pages/Overview/Overview";
import VisitorsPage from "@/pages/Visitors/VisitorsPage";
import AddVisitorPage from "@/pages/Visitors/AddVisitorPage";
import VisitorPassPage from "@/pages/Visitors/VisitorPassPage";
import TrackVisitorPage from "@/pages/Visitors/TrackVisitorPage";
import DuesPage from "@/pages/Dues/DuesPage";
import PayDuesPage from "@/pages/Dues/PayDuesPage";
import PaymentResultPage from "@/pages/Dues/PaymentResultPage";
import PaymentHistoryPage from "@/pages/Dues/PaymentHistoryPage";
import AutoPaySettingsPage from "@/pages/Dues/AutoPaySettingsPage";
import AddCardPage from "@/pages/Dues/AddCardPage";
import CommunityPage from "@/pages/Community/CommunityPage";
import MaintenancePage from "@/pages/Maintenance/MaintenancePage";
import NewMaintenanceRequestPage from "@/pages/Maintenance/NewMaintenanceRequestPage";
import MaintenanceDetailPage from "@/pages/Maintenance/MaintenanceDetailPage";
import ProfilePage from "@/pages/Profile/ProfilePage";
import EditProfilePage from "@/pages/Profile/EditProfilePage";
import HouseholdPage from "@/pages/Profile/HouseholdPage";
import HouseholdMemberFormPage from "@/pages/Profile/HouseholdMemberFormPage";
import VehiclesPage from "@/pages/Profile/VehiclesPage";
import VehicleFormPage from "@/pages/Profile/VehicleFormPage";
import EmergencyContactsPage from "@/pages/Profile/EmergencyContactsPage";
import EmergencyContactFormPage from "@/pages/Profile/EmergencyContactFormPage";
import ProfileSettingsPage from "@/pages/Profile/ProfileSettingsPage";
import HelpPage from "@/pages/Profile/HelpPage";
import {
  Building2,
  CreditCard,
  Home,
  User,
  Users,
  Wrench,
} from "lucide-react";
import { NavGroup } from "@/Components/Shared/types";

export const adminRoutes: NavGroup[] = [
  {
    title: "",
    items: [
      {
        title: "Home",
        url: "overview",
        icon: Home,
        showChevron: false,
        element: <OverviewPage />,
      },
      {
        title: "Visitors",
        url: "visitors",
        icon: Users,
        showChevron: false,
        element: <VisitorsPage />,
      },
      {
        title: "Dues",
        url: "dues",
        icon: CreditCard,
        showChevron: false,
        element: <DuesPage />,
      },
      {
        title: "Community",
        url: "community",
        icon: Building2,
        showChevron: false,
        element: <CommunityPage />,
      },
      {
        title: "Maintenance",
        url: "maintenance",
        icon: Wrench,
        showChevron: false,
        element: <MaintenancePage />,
      },
      {
        title: "Profile",
        url: "profile",
        icon: User,
        showChevron: false,
        element: <ProfilePage />,
      },
    ],
  },
];

export const adminDetailRoutes: RouteObject[] = [
  { path: "visitors/add", element: <AddVisitorPage /> },
  { path: "visitors/:visitorId/pass", element: <VisitorPassPage /> },
  { path: "visitors/:visitorId/track", element: <TrackVisitorPage /> },
  { path: "dues/pay", element: <PayDuesPage /> },
  {
    path: "dues/payment-result/:transactionId",
    element: <PaymentResultPage />,
  },
  { path: "dues/history", element: <PaymentHistoryPage /> },
  { path: "dues/autopay", element: <AutoPaySettingsPage /> },
  { path: "dues/cards/add", element: <AddCardPage /> },
  { path: "maintenance/new", element: <NewMaintenanceRequestPage /> },
  { path: "maintenance/:ticketCode", element: <MaintenanceDetailPage /> },
  { path: "profile/edit", element: <EditProfilePage /> },
  { path: "profile/household", element: <HouseholdPage /> },
  { path: "profile/household/add", element: <HouseholdMemberFormPage /> },
  {
    path: "profile/household/:memberId/edit",
    element: <HouseholdMemberFormPage />,
  },
  { path: "profile/vehicles", element: <VehiclesPage /> },
  { path: "profile/vehicles/add", element: <VehicleFormPage /> },
  { path: "profile/vehicles/:vehicleId/edit", element: <VehicleFormPage /> },
  { path: "profile/emergency-contacts", element: <EmergencyContactsPage /> },
  {
    path: "profile/emergency-contacts/add",
    element: <EmergencyContactFormPage />,
  },
  {
    path: "profile/emergency-contacts/:contactId/edit",
    element: <EmergencyContactFormPage />,
  },
  { path: "profile/settings", element: <ProfileSettingsPage /> },
  { path: "profile/help", element: <HelpPage /> },
];
