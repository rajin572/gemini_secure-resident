import { Mail, MapPin, Pencil, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/Components/ui/button";
import ReuseCard from "@/Components/ui/CustomUi/ReuseCard";
import InitialsAvatar from "@/Components/Dashboard/shared/InitialsAvatar";
import { IMeUser } from "@/types";
import { getUploadedImageUrl } from "./profileUtils";

interface ProfileSummaryCardProps {
  user: IMeUser;
  lotLabel: string;
}

const ProfileSummaryCard = ({ user, lotLabel }: ProfileSummaryCardProps) => {
  const fullName = `${user.first_name} ${user.last_name}`;
  const communityName = user.resident?.community?.name ?? "";
  const address = [lotLabel, user.resident?.street, communityName]
    .filter(Boolean)
    .join(", ");
  const contactRows = [
    { icon: Phone, label: "Phone", value: user.phone ?? "", mono: true },
    { icon: Mail, label: "Email address", value: user.email, mono: false },
    { icon: MapPin, label: "Address", value: address, mono: false },
  ];

  return (
    <ReuseCard className="p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex min-w-0 items-center gap-4">
          <InitialsAvatar
            name={fullName}
            imageUrl={getUploadedImageUrl(user.avatar)}
            className="size-16 text-lg"
          />
          <div className="min-w-0">
            <p className="text-xl font-semibold leading-tight text-black">
              {fullName}
            </p>
            <p className="text-xs text-black">
              {[user.role?.name, lotLabel].filter(Boolean).join(" · ")}
            </p>
            <p className="text-xs font-medium text-[#155dfc]">
              {communityName}
            </p>
          </div>
        </div>
        <Button
          asChild
          className="h-9 rounded-md bg-[#0d5bff] px-4 text-xs font-semibold text-white hover:bg-[#0a4ad6]"
        >
          <Link to="/admin/profile/edit">
            <Pencil className="size-3.5" />
            <span>Edit Profile</span>
          </Link>
        </Button>
      </div>

      <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-black">
        Contact Information
      </h3>
      <dl className="mt-3 space-y-3">
        {contactRows.map(({ icon: Icon, label, value, mono }) => (
          <div
            key={label}
            className="flex items-start justify-between gap-4 text-sm text-black"
          >
            <dt className="flex shrink-0 items-center gap-2 text-black">
              <Icon className="size-4 text-black" />
              <span>{label}</span>
            </dt>
            <dd className={mono ? "text-right font-mono" : "text-right"}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </ReuseCard>
  );
};

export default ProfileSummaryCard;
