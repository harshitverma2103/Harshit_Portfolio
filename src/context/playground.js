import { createContext, useContext } from "react";

export const PlaygroundContext = createContext(null);
export const usePlayground = () => useContext(PlaygroundContext);
