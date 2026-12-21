"use client";

import { Provider } from "react-redux";
import store from "@/lib/store";
import { CalculatorShell } from "./components/CalculatorShell";

export default function Home() {
  return (
    <Provider store={store}>
      <CalculatorShell />
    </Provider>
  );
}
