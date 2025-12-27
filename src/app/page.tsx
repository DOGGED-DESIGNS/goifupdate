import { Bankdetails } from "@/components/Bankdetails";
import Donate from "@/components/Donate";
import Footer from "@/components/Footer";
import Galary from "@/components/Galary";
import Give from "@/components/Give";
import Hero from "@/components/Hero";
import MaxWrapper from "@/components/MaxWrapper";
import Navbar from "@/components/Navbar";
import Testimonials from "@/components/Testimonials";
import { Button } from "@/components/ui/button";
import Usp from "@/components/Usp";
import Volunteer from "@/components/Volunteer";
import React from "react";

export default function page() {
  return (
    <MaxWrapper>
      {/* <Navbar /> */}
      <Hero />
      {/* <Usp /> */}
      <Galary />
      <Donate />
      {/* <Volunteer /> */}
      {/* <Give /> */}
      <Testimonials />
      <Bankdetails />
      {/* <Footer /> */}
    </MaxWrapper>
  );
}

// https://www.charitywater.org/
