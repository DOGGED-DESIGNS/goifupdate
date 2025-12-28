"use client";
import Image from "next/image";
import React, { useContext } from "react";
import { Button } from "./ui/button";
import { ContextProvider } from "@/contexts/context";
import Link from "next/link";

export default function Donate() {
  const { price, setPrice } = useContext(ContextProvider);
  return (
    <div className=" max-w-screen-lg my-20 px-3 flex mx-auto flex-col  ">
      <div className="grid  items-center grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <h1 className=" h1 text-center">
            {" "}
            IT STARTS WITH{" "}
            <span className=" after:h-2 inline-block after:w-full   after:contents-['']  after:bg-primary/70 relative after:absolute md:after:h-4 after:top-[85%] after:left-0 after:-z-10 after:-translate-y-full ">
              {" "}
              YOU
            </span>{" "}
          </h1>
          <p className=" font-light p2 mt-4 text-center">
            You play a direct role in providing care and support to people
            facing homelessness and hardship. Your generosity helps fund
            outreach programs, education, and essential services for vulnerable
            individuals. By giving, you strengthen communities and restore
            dignity to those in need. Your support turns compassion into
            measurable, life-changing action.
          </p>

          <Link href={"#money"} className=" my-10 flex flex-col">
            <Button
              onClick={() => setPrice(40)}
              size={"lg"}
              className=" mx-auto rounded-none"
            >
              {" "}
              DONATE{" "}
            </Button>
          </Link>
        </div>

        <div>
          <div className=" relative w-full  rounded-3xl overflow-hidden  aspect-square ">
            <Image
              alt="image"
              fill
              src={"/donateimg.jpg"}
              className=" rounded-lg overflow-hidden w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
