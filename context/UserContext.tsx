"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import {ContextTypes} from "../types/UserContextTypes"

const defaultValue: ContextTypes = {
  isDark: false,
  setIsDark: () => {},
  handleToggle: () => {},
};

const UserContext = createContext<ContextTypes>(defaultValue);

export const UserProvider = ({children} : {children : ReactNode}) => {
    const [isDark, setIsDark] = useState(false);

    const handleToggle = () => {
        if (isDark) {
            document.body.classList.remove("dark");
        } else {
            document.body.classList.add("dark");
        }
        setIsDark((prev) => !prev);
    }

    const value = {
        isDark,
        setIsDark,
        handleToggle,
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
}

export const useUser = () => useContext(UserContext);