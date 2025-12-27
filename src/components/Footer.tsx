"use client";
import Link from "next/link";
import React from "react";
import { Facebook, Help, Instagram, Office, Phone, Twitter } from "./svgs";

export default function Footer() {
  return (
    <div className="  px-3 py-10 bg-white flex-col flex">
      <div className=" max-w-screen-lg w-full items-start  grid gap-10  grid-cols-2 md:grid-cols-3  mx-auto">
        <div className=" ">
          <h2 className=" p2 font-medium">About Us</h2>

          <div className="  flex mt-2  flex-col space-y-2">
            <Link
              href={"#"}
              className="font-light   text-foreground capitalize h6"
            >
              {" "}
              home{" "}
            </Link>
          </div>
        </div>
        <div className=" ">
          <h2 className=" p2 font-medium">Take Action</h2>

          <div className="  flex mt-2  flex-col space-y-2">
            <Link
              href={"#"}
              className="font-light   text-foreground capitalize h6"
            >
              {" "}
              home{" "}
            </Link>
          </div>
        </div>
        <div className=" ">
          <h2 className=" p2 font-medium">Contact</h2>

          <div className="  flex mt-2  flex-col space-y-2">
            <Link
              href={"#"}
              className="font-light   text-foreground capitalize h6"
            >
              {" "}
              home{" "}
            </Link>
          </div>
        </div>
      </div>

      <hr className="max-w-screen-lg w-full mx-auto my-3  border-black/10 " />
      <div className="my-8 max-w-screen-lg w-full mx-auto flex gap-5 ">
        <Link href={"#"}>
          {" "}
          <Facebook className="w-5 fill-current h-5 text-slate-900 hover:text-slate-700/50  duration-200 transition-all" />{" "}
        </Link>
        <Link href={"#"}>
          {" "}
          <Twitter className="w-5 h-5 fill-current text-slate-900 hover:text-slate-700/50  duration-200 transition-all" />{" "}
        </Link>
        <Link href={"#"}>
          {" "}
          <Instagram className="w-5 fill-current h-5 text-slate-900 hover:text-slate-700/50  duration-200 transition-all" />{" "}
        </Link>
      </div>
      <div className=" max-w-screen-lg w-full mx-auto">
        <div className=" grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex ">
              <div className=" mx-auto  ">
                <Help />
              </div>
            </div>

            <p className=" h2 text-center font-bold mt-4">Contact</p>

            <div>
              <p className=" h6 font-light text-center">TEL: +232 223 2343</p>
            </div>
          </div>
          <div>
            <div className="flex ">
              <div className=" mx-auto  ">
                <Phone />
              </div>
            </div>

            <p className=" h2 text-center font-bold mt-4">Contact</p>

            <div>
              <p className=" h6 font-light text-center">TEL: +232 223 2343</p>
            </div>
          </div>
          <div>
            <div className="flex ">
              <div className=" mx-auto  ">
                <Office />
              </div>
            </div>

            <p className=" h2 text-center font-bold mt-4">Contact</p>

            <div>
              <p className=" h6 font-light text-center">TEL: +232 223 2343</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
