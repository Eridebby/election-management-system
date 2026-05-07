"use client";
import { createContext, Dispatch, SetStateAction, use, useState } from "react";

import { RFC } from "@/types";

const Context = createContext({} as IContext);
export const useDashboardContext = () => use(Context);

const DashboardProvider: RFC = ({ children }) => {
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    null,
  );
  const [selectedRoleId, setSelectedRoleId] = useState<number | undefined>(
    undefined,
  );

  return (
    <Context.Provider
      value={{
        selectedProductId,
        setSelectedProductId,
        selectedRoleId,
        setSelectedRoleId,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default DashboardProvider;

interface IContext {
  selectedProductId: number | null;
  setSelectedProductId: Dispatch<SetStateAction<number | null>>;
  selectedRoleId: number | undefined;
  setSelectedRoleId: Dispatch<SetStateAction<number | undefined>>;
}
