import React, { useId } from "react";

import { AvatarDesignData } from "../data";

const AvatarContext = React.createContext<{
  design: AvatarDesignData;
  prefix: string;
}>(null!);

export interface AvatarProviderProps {
  design: AvatarDesignData;
  children?: React.ReactNode;
}

/**
 * Provides a prefix for all avatar pieces
 */
export function AvatarProvider({ design, children }: AvatarProviderProps) {
  const prefix = useId();
  return (
    <AvatarContext.Provider value={{ design, prefix }}>
      {children}
    </AvatarContext.Provider>
  );
}

/**
 * Returns the prefix for all avatar pieces in this local context
 */
export function useAvatarPrefix() {
  const { prefix } = React.useContext(AvatarContext);
  return prefix;
}

/**
 * Get the design for all avatar pieces
 */
export function useAvatarDesign() {
  const { design } = React.useContext(AvatarContext);
  return design;
}
