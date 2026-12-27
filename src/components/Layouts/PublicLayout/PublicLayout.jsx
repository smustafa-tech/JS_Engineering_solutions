import React from "react";
import Navigation from "../../Navigation/Navigation";
import { Outlet } from "react-router-dom";
import WhatsAppButton from "../../WhatsAppButton/WhatsAppButton";

export default function PublicLayout() {
  return (
    <>
      <Navigation />
      <Outlet />
      <WhatsAppButton />
    </>
  );
}
