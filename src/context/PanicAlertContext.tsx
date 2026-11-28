import { createContext, ReactNode, useContext, useState } from "react";

interface PanicAlertContextValue {
  isOpen: boolean;
  openPanicModal: () => void;
  closePanicModal: () => void;
}

const PanicAlertContext = createContext<PanicAlertContextValue | null>(null);

export const PanicAlertProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <PanicAlertContext.Provider
      value={{
        isOpen,
        openPanicModal: () => setIsOpen(true),
        closePanicModal: () => setIsOpen(false),
      }}
    >
      {children}
    </PanicAlertContext.Provider>
  );
};

export const usePanicAlert = () => {
  const ctx = useContext(PanicAlertContext);
  if (!ctx) {
    throw new Error("usePanicAlert must be used inside PanicAlertProvider");
  }
  return ctx;
};
