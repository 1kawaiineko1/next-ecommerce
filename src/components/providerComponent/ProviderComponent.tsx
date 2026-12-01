"use client";
import AuthContextProvider from "@/context/AuthContext";
import React from "react";
import { Provider } from "react-redux";
import Navbar from "../common/navbar";
import { Toaster } from "sonner";
import { store } from "@/redux/store";
import BenefitsBar from "../common/BenefitsBar";
import Footer from "../common/Footer";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
export default function ProviderComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthContextProvider>
      <Provider store={store}>
        <Navbar />
        <Toaster position="top-center" richColors />
        {children}
        <BenefitsBar />
        <Footer />
      </Provider>
    </AuthContextProvider>
  );
}
