"use client";
import React, { useReducer, createContext, useState } from "react";

export const ContextProvider = createContext<{
  nav: boolean;
  setNav: React.Dispatch<React.SetStateAction<boolean>>;
  price: number;
  setPrice: React.Dispatch<React.SetStateAction<number>>;
}>({
  nav: false,
  setNav: () => {},
  price: 0,
  setPrice: () => {},
});

export default function ContextMain({
  children,
}: {
  children: React.ReactNode;
}) {
  const [nav, setNav] = useState(false);
  const [price, setPrice] = useState(0);

  return (
    <ContextProvider.Provider value={{ nav, setNav, price, setPrice }}>
      {children}
    </ContextProvider.Provider>
  );
}
