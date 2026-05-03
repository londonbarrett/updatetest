import { memo } from "react";

export const GlobalPreloader = memo(() => (
  <div className="animate-gradient bg-linear-to-r from-amber-500 h-1 fixed to-purple-500 via-pink-500 w-screen" />
));

GlobalPreloader.displayName = "common.components.GlobalPreloader";
