import {
  IAppSettings,
  IEmergencyContact,
  IFamilyMember,
  IHelpCenterData,
  IResidentProfile,
  IResidentVehicle,
} from "@/types";

export const DUMMY_PROFILE: IResidentProfile = {
  _id: "resident-1",
  firstName: "Jhon",
  lastName: "Doe",
  email: "example@gmail.com",
  phone: "+1 325 586 5644",
  address: "Lot 125, Phoenix Park Village 1, Greater Portmore, St. Catherine",
  roleLabel: "Resident",
  communityName: "Phoenix Park Village 1",
  phaseLabel: "Phase 1",
  lotLabel: "Lot 125",
  householdCount: 2,
  vehicleCount: 2,
  emergencyContactCount: 2,
};

export const DUMMY_FAMILY_MEMBERS: IFamilyMember[] = [
  {
    _id: "member-1",
    firstName: "Marcus",
    lastName: "Campbell",
    email: "marcus.campbell@example.com",
    phone: "+1 (876) 555-0194",
    relation: "Spouse",
  },
  {
    _id: "member-2",
    firstName: "Kobe",
    lastName: "Campbell",
    email: "kobe.campbell@example.com",
    phone: "+1 (876) 555-0199",
    relation: "Child",
  },
];

export const DUMMY_VEHICLES: IResidentVehicle[] = [
  {
    _id: "vehicle-1",
    vehicleType: "SUV",
    licensePlate: "6546 KL",
    model: "Toyota RAV4 2023",
    color: "Silver",
  },
  {
    _id: "vehicle-2",
    vehicleType: "SUV",
    licensePlate: "6546 KL",
    model: "Suzuki Vitara 2021",
    color: "Black",
  },
];

export const DUMMY_EMERGENCY_CONTACTS: IEmergencyContact[] = [
  {
    _id: "contact-1",
    firstName: "Marcus",
    lastName: "Campbell",
    relation: "Spouse",
    phone: "+1 (876) 555-0194",
  },
  {
    _id: "contact-2",
    firstName: "Kobe",
    lastName: "Campbell",
    relation: "Father",
    phone: "+1 (876) 555-0199",
  },
];

export const DUMMY_APP_SETTINGS: IAppSettings = {
  biometricEnabled: true,
  panicHoldSeconds: 2.5,
  currency: "JMD",
  offlineSyncEnabled: false,
  lastSyncLabel: "Just now",
};

export const DUMMY_HELP_CENTER: IHelpCenterData = {
  contacts: [
    {
      _id: "help-gate",
      title: "Main Gate Security Desk",
      description: "24/7 Gatehouse Intercom & Guard Dispatch",
      phone: "+18765550101",
      actionLabel: "Call Now",
      tone: "primary",
    },
    {
      _id: "help-police",
      title: "Greater Portmore Police Station",
      description: "Jamaica Constabulary Force (JCF)",
      phone: "119",
      actionLabel: "Call 119",
      tone: "danger",
    },
    {
      _id: "help-office",
      title: "Community Property Office",
      description: "Mon–Fri 8:30 AM – 4:30 PM",
      phone: "+18765550102",
      actionLabel: "Call Now",
      tone: "dark",
    },
  ],
  faqs: [
    {
      _id: "faq-gate",
      question: "How Do Visitors Get Through The Gate?",
      answer:
        "Generate an encrypted QR Gate Pass from the Visitors tab and share the QR code or 4-digit Gate Passcode with your guest. At Main Boulevard Gate 1, the security officer scans the pass, verifies the driver ID, and logs entry directly to your Track Visitor timeline.",
    },
    {
      _id: "faq-offline",
      question: "What If My Phone Has No Internet?",
      answer:
        "Gate passes you already created stay available offline. New passes and incident reports are queued and sync automatically once your connection returns.",
    },
    {
      _id: "faq-vote",
      question: "Who Votes In The Community Election?",
      answer:
        "Every verified lot owner in good standing may vote. Tenants can take part when their landlord assigns a proxy through the Community tab.",
    },
  ],
};

export const getDummyFamilyMember = (id?: string): IFamilyMember | undefined =>
  DUMMY_FAMILY_MEMBERS.find((member) => member._id === id);

export const getDummyVehicle = (id?: string): IResidentVehicle | undefined =>
  DUMMY_VEHICLES.find((vehicle) => vehicle._id === id);

export const getDummyEmergencyContact = (
  id?: string
): IEmergencyContact | undefined =>
  DUMMY_EMERGENCY_CONTACTS.find((contact) => contact._id === id);
