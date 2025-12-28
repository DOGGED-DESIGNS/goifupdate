"use client";
import React, { useContext, useState } from "react";
import { Mail, MenuIcon, Plus, User, X } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { Give, Logosvg } from "./svgs";
import { motion } from "motion/react";
import { ContextProvider } from "@/contexts/context";
export default function Navbar() {
  const [toggle, setToggle] = useState(false);
  const { setPrice, price } = useContext(ContextProvider);
  const { nav, setNav } = useContext(ContextProvider);
  return (
    <nav className=" z-50  fixed w-full  md:px-6 px-2 border flex  py-4  bg-white">
      <div className=" items-center flex gap-2">
        {toggle ? (
          <X
            onClick={() => {
              setNav(false);
            }}
            className="   cursor-pointer md:hidden"
          />
        ) : (
          <MenuIcon
            onClick={() => setNav(true)}
            className="   cursor-pointer md:hidden"
          />
        )}
        <div className=" items-center flex gap-1">
          <Logosvg className="  w-20 h-12" />
          <Link
            onClick={() => setNav(false)}
            href={"/"}
            className="   whitespace-nowrap upppercase  font-semibold md:p h6"
          >
            RAH <span className=" text-red-600 ">VISION</span> <br /> MINISTRIES
          </Link>
        </div>
      </div>

      <div className=" hidden items-center justify-center md:flex  flex-1 space-x-5">
        <Link
          onClick={() => setNav(false)}
          href={"/about"}
          className=" after:contents-[''] after:absolute relative after:h-px after:duration-300 after:transition-all after:ease-in-out hover:after:bg-primary after:top-full after:left-0 after:w-full p2 uppercase"
        >
          {" "}
          ABOUT
        </Link>
        <Link
          onClick={() => setNav(false)}
          href={"/takeaction"}
          className=" after:contents-[''] after:absolute relative after:h-px after:duration-300 after:transition-all after:ease-in-out hover:after:bg-primary after:top-full after:left-0 after:w-full p2 uppercase"
        >
          {" "}
          TAKE ACTION
        </Link>
        <Link
          onClick={() => setNav(false)}
          href={"#"}
          className=" after:contents-[''] after:absolute relative after:h-px after:duration-300 after:transition-all after:ease-in-out hover:after:bg-primary after:top-full after:left-0 after:w-full p2 uppercase"
        >
          {" "}
          FINANCIAL REPORTs
        </Link>
      </div>

      <div className=" ml-auto items-center flex">
        <div className=" hidden md:block md:px-4 border-r border-slate-950">
          <Button className="" variant={"ghost"}>
            {" "}
            SIGIN{" "}
          </Button>
        </div>
        <Link href={"/#money"} className=" md:px-4">
          <Button onClick={() => setPrice(40)}>
            {" "}
            GIVE <Give className="fill-current  " />{" "}
          </Button>
        </Link>
      </div>

      <motion.div
        initial={{
          x: "-105%",
        }}
        animate={
          nav
            ? {
                x: 0,
              }
            : {
                x: "-105%",
              }
        }
        className=" bg-white p-5 pb-10 flex flex-col z-30  w-full absolute top-full left-0 "
      >
        <Link
          href={"/takeaction"}
          onClick={() => setNav(false)}
          className=" flex py-3 border-b "
        >
          <div className="flex-1">
            <p className="  p2 uppercase "> TAKE ACTION </p>
          </div>

          <div className="p-1 border rounded-full">
            <Plus />
          </div>
        </Link>

        <Link
          href={"/about"}
          onClick={() => setNav(false)}
          className=" flex py-3 border-b "
        >
          <div className="flex-1">
            <p className="  p2 uppercase "> ABOUT US </p>
          </div>

          <div className="border p-1 rounded-full">
            <Plus />
          </div>
        </Link>
        <Link
          onClick={() => setNav(false)}
          href={"#"}
          className=" flex py-3 border-b "
        >
          <div className="flex-1">
            <p className="  p2 uppercase "> FINANCIAL REPORT </p>
          </div>

          <div className="border p-1 rounded-full">
            <Plus />
          </div>
        </Link>
        {/* this is the signin section */}
        <div className=" flex flex-col space-y-6">
          <Link
            onClick={() => setNav(false)}
            href={"#"}
            className=" mt-10 h6 flex gap-2"
          >
            <User className="w-5 h-5" /> Sign in
          </Link>
          <Link
            onClick={() => setNav(false)}
            href={"#"}
            className=" h6 flex gap-2"
          >
            <Mail className="w-5 h-5" /> Get our emails to stay in the know
          </Link>
        </div>
      </motion.div>
    </nav>
  );
}
