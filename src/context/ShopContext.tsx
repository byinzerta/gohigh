import { createContext, useContext, useState, type ReactNode } from "react";

export type ShopTab = "DRAGBAR" | "LIFE POD" | "OXBAR MINI";

type ShopCtx = {
  isOpen: boolean;
  activeTab: ShopTab;
  openShop: (tab?: ShopTab) => void;
  closeShop: () => void;
  setActiveTab: (tab: ShopTab) => void;
};

const Ctx = createContext<ShopCtx | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ShopTab>("DRAGBAR");

  const openShop = (tab?: ShopTab) => {
    if (tab) setActiveTab(tab);
    setIsOpen(true);
    if (typeof document !== "undefined") document.body.style.overflow = "hidden";
  };
  const closeShop = () => {
    setIsOpen(false);
    if (typeof document !== "undefined") document.body.style.overflow = "";
  };

  return (
    <Ctx.Provider value={{ isOpen, activeTab, openShop, closeShop, setActiveTab }}>
      {children}
    </Ctx.Provider>
  );
}

export function useShop() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useShop must be used within ShopProvider");
  return c;
}