"use client";
import Link from "next/link";
import React from "react";
import { Facebook, Instagram, Twitter } from "./svgs";

export default function Footer() {
  return (
    <div className="  px-3 py-10 bg-white flex-col flex">
      <div className=" max-w-screen-lg w-full items-center  grid gap-10  grid-cols-2 md:grid-cols-3  mx-auto">
        <div className=" ">
          <h2 className=" p2 font-bold">Contact</h2>

          <div className="  flex mt-2  flex-col space-y-2">
            <Link href={"#"} className=" capitalize h6">
              {" "}
              home{" "}
            </Link>
            <Link href={"#"} className=" capitalize h6">
              {" "}
              home{" "}
            </Link>
            <Link href={"#"} className=" capitalize h6">
              {" "}
              home{" "}
            </Link>
          </div>
        </div>
        <div className=" ">
          <h2 className=" p2 font-bold">Contact</h2>

          <div className="  flex mt-2  flex-col space-y-2">
            <Link
              href={"#"}
              className="font-light text-slate-600 capitalize h6"
            >
              {" "}
              home{" "}
            </Link>
          </div>
        </div>
        <div className=" ">
          <h2 className=" p2 font-bold">Contact</h2>

          <div className="  flex mt-2  flex-col space-y-2">
            <Link
              href={"#"}
              className=" text-slate-600 capitalize font-light h6"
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
        <p className=" font-light text-justify text-slate-500 h6 ">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. In nemo
          laudantium pariatur. Ab nobis sapiente enim vero suscipit incidunt,
          officiis, nesciunt dignissimos cumque voluptatum odit animi beatae ut
          labore officia laborum modi non. Quasi, reiciendis laudantium iure
          consequuntur repudiandae quaerat provident dignissimos, eius pariatur
          quos corrupti asperiores impedit minus nihil?
        </p>
      </div>
    </div>
  );
}
