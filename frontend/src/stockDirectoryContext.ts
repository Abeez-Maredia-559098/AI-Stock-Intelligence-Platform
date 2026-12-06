import { createContext } from "react";
import type { Stock } from "./stockSearch";

export const StockDirectoryContext = createContext<Record<string, Stock>>({});
