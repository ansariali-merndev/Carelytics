import React from "react";

export interface ContextTypes { 
    isDark: boolean,
    setIsDark: React.Dispatch<React.SetStateAction<boolean>>,
    handleToggle: () => void,
};