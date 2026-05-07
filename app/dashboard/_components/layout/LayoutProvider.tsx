"use client";
import { RFC } from "@/types";
import { createContext, use } from "react";

const Context = createContext({} as IContext);
export const useLayoutContext = () => use(Context)

const LayoutProvider: RFC<Props> = ({ children, navbarOpened, toggleNavbar }) => {
  return (
    <Context.Provider value={{ navbarOpened, toggleNavbar }}>
      {children}
    </Context.Provider>
  );
};

export default LayoutProvider;

interface Props {
  navbarOpened: boolean;
  toggleNavbar: () => void;
}

interface IContext {
  navbarOpened: boolean;
  toggleNavbar: () => void;
}
