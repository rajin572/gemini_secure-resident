export interface IBreadcrumb {
  parent: string;
  child?: string;
}

const ROUTE_BREADCRUMBS: Array<{
  test: (pathname: string) => boolean;
  crumb: IBreadcrumb | ((pathname: string) => IBreadcrumb);
}> = [
  {
    test: (p) => p === "/admin/visitors/add",
    crumb: { parent: "Visitors", child: "Add Visitor" },
  },
  {
    test: (p) => /^\/admin\/visitors\/[^/]+\/pass$/.test(p),
    crumb: { parent: "Visitors", child: "QR Gate Pass" },
  },
  {
    test: (p) => /^\/admin\/visitors\/[^/]+\/track$/.test(p),
    crumb: { parent: "Visitors", child: "Track Visitor" },
  },
  { test: (p) => p.startsWith("/admin/visitors"), crumb: { parent: "Visitors" } },
  {
    test: (p) => p === "/admin/dues/pay",
    crumb: { parent: "Dues", child: "Pay Dues" },
  },
  {
    test: (p) => p.startsWith("/admin/dues/payment-result"),
    crumb: { parent: "Dues", child: "Payment Result" },
  },
  {
    test: (p) => p === "/admin/dues/history",
    crumb: { parent: "Dues", child: "Payment History" },
  },
  {
    test: (p) => p === "/admin/dues/autopay",
    crumb: { parent: "Dues", child: "AutoPay Settings" },
  },
  {
    test: (p) => p === "/admin/dues/cards/add",
    crumb: { parent: "Dues", child: "Add New Card" },
  },
  { test: (p) => p.startsWith("/admin/dues"), crumb: { parent: "Dues" } },
  {
    test: (p) => p.startsWith("/admin/community"),
    crumb: { parent: "Community" },
  },
  {
    test: (p) => p === "/admin/maintenance/new",
    crumb: { parent: "Maintenance", child: "New Request" },
  },
  {
    test: (p) => /^\/admin\/maintenance\/[^/]+$/.test(p),
    crumb: (p) => ({ parent: "Maintenance", child: `#${p.split("/").pop()}` }),
  },
  {
    test: (p) => p.startsWith("/admin/maintenance"),
    crumb: { parent: "Maintenance" },
  },
  {
    test: (p) => p === "/admin/profile/edit",
    crumb: { parent: "Profile", child: "Edit Information" },
  },
  {
    test: (p) => p === "/admin/profile/household",
    crumb: { parent: "Profile", child: "Household Members" },
  },
  {
    test: (p) => p === "/admin/profile/household/add",
    crumb: { parent: "Profile", child: "Add Household Member" },
  },
  {
    test: (p) => p.startsWith("/admin/profile/household/"),
    crumb: { parent: "Profile", child: "Edit Household Member" },
  },
  {
    test: (p) => p === "/admin/profile/vehicles",
    crumb: { parent: "Profile", child: "My Vehicles" },
  },
  {
    test: (p) => p === "/admin/profile/vehicles/add",
    crumb: { parent: "Profile", child: "Add Vehicle" },
  },
  {
    test: (p) => p.startsWith("/admin/profile/vehicles/"),
    crumb: { parent: "Profile", child: "Edit Vehicle" },
  },
  {
    test: (p) => p === "/admin/profile/emergency-contacts",
    crumb: { parent: "Profile", child: "Emergency Contacts" },
  },
  {
    test: (p) => p === "/admin/profile/emergency-contacts/add",
    crumb: { parent: "Profile", child: "Add Emergency Contact" },
  },
  {
    test: (p) => p.startsWith("/admin/profile/emergency-contacts/"),
    crumb: { parent: "Profile", child: "Edit Emergency Contact" },
  },
  {
    test: (p) => p === "/admin/profile/settings",
    crumb: { parent: "Profile", child: "Settings" },
  },
  {
    test: (p) => p === "/admin/profile/help",
    crumb: { parent: "Profile", child: "Get Help" },
  },
  { test: (p) => p.startsWith("/admin/profile"), crumb: { parent: "Profile" } },
];

const COMMUNITY_TAB_LABELS: Record<string, string> = {
  all: "All Updates",
  amenities: "Amenities",
  notices: "Notices",
  voting: "E-Voting",
  incidents: "Incidents",
  meetings: "Meetings",
  bylaws: "Bylaws",
};

export const getBreadcrumb = (pathname: string, search = ""): IBreadcrumb => {
  const clean = pathname.replace(/\/+$/, "");
  if (clean === "/admin/community") {
    const tab = new URLSearchParams(search).get("tab") ?? "all";
    return { parent: "Community", child: COMMUNITY_TAB_LABELS[tab] ?? "All Updates" };
  }
  const match = ROUTE_BREADCRUMBS.find((entry) => entry.test(clean));
  if (!match) return { parent: "Home" };
  return typeof match.crumb === "function" ? match.crumb(clean) : match.crumb;
};
