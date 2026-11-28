import { ReactNode } from "react";
import AuthHeroPanel from "@/Components/Auth/AuthHeroPanel";
import AuthCard from "@/Components/Auth/AuthCard";
import {
  authCardClassName,
  authInputClassName,
  authLabelClassName,
  authPasswordToggleClassName,
  authPrimaryButtonClassName,
  authSecondaryButtonClassName,
} from "@/Components/Auth/authStyles";

interface AuthLayoutProps {
  subtitle?: string;
  cardTitle?: ReactNode;
  cardDescription?: ReactNode;
  cardAlign?: "center" | "left";
  headerSlot?: ReactNode;
  footerSlot?: ReactNode;
  cardClassName?: string;
  children: ReactNode;
}

export {
  authCardClassName,
  authInputClassName,
  authLabelClassName,
  authPasswordToggleClassName,
  authSecondaryButtonClassName,
};
export const authButtonClassName = authPrimaryButtonClassName;

const AuthLayout = ({
  cardTitle,
  cardDescription,
  cardAlign = "center",
  headerSlot,
  footerSlot,
  cardClassName,
  children,
}: AuthLayoutProps) => {
  return (
    <div className="min-h-screen w-full bg-[#061124] grid grid-cols-1 lg:grid-cols-[46%_54%]">
      <AuthHeroPanel />

      <main className="flex items-center justify-center bg-[#061124] px-4 py-10 sm:px-8 lg:px-12">
        <AuthCard
          title={cardTitle}
          description={cardDescription}
          align={cardAlign}
          headerSlot={headerSlot}
          footerSlot={footerSlot}
          className={cardClassName}
        >
          {children}
        </AuthCard>
      </main>
    </div>
  );
};

export default AuthLayout;
