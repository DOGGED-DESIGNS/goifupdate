"use client";
import Link from "next/link";
import React from "react";
import {
  Facebook,
  Help,
  Instagram,
  Office,
  Phone,
  Ticktok,
  Twitter,
  Whatsapp,
} from "./svgs";

export default function Footer() {
  return (
    <div className="  px-3 py-10 bg-white flex-col flex">
      <div className=" max-w-screen-lg w-full items-start justify-center  grid gap-2  grid-cols-2 md:grid-cols-4  mx-auto">
        <div className=" ">
          {/* <h2 className=" p2 font-medium">About Us</h2> */}

          <div className="  flex mt-2  flex-col ">
            <Link
              href={"#"}
              className="font-light uppercase  p2   text-foreground "
            >
              HOME
            </Link>
          </div>
        </div>
        <div className=" ">
          {/* <h2 className=" p2 font-medium">Take Action</h2> */}

          <div className="  flex mt-2  flex-col">
            <Link
              href={"#"}
              className="font-light uppercase  p2   text-foreground "
            >
              Take Action
            </Link>
          </div>
        </div>
        <div className=" ">
          <div className="  flex mt-2  flex-col ">
            <Link
              href={"#"}
              className="font-light uppercase  p2   text-foreground "
            >
              Financial Reports
            </Link>
          </div>
        </div>
        <div className=" ">
          {/* <h2 className=" p2 font-medium">Contact</h2> */}

          <div className="  flex mt-2  flex-col">
            <Link
              href={"#"}
              className="font-light uppercase  p2   text-foreground "
            >
              About us
            </Link>
          </div>
        </div>
      </div>

      <hr className="max-w-screen-lg w-full mx-auto my-3  border-black/10 " />
      <div className="my-10 max-w-screen-lg justify-center w-full mx-auto flex gap-5 ">
        <Link
          target="_blank"
          href={"/"}
          className=" group p-2 rounded-full transition-all duration-300 ease-in-out hover:bg-[#1877F2]"
        >
          <Facebook className=" group-hover:text-white transition-all duration-300 ease-in-ou fill-current h-5 w-5" />
        </Link>
        {/* twiter */}
        {/* <Link
          href={"#"}
          className=" group p-2 rounded-full transition-all duration-300 ease-in-out hover:bg-[#1DA1F2]"
        >
          <Twitter className=" group-hover:text-white transition-all duration-300 ease-in-ou fill-current h-5 w-5" />
        </Link> */}
        {/* pinterstes */}
        {/* <Link
          href={"#"}
          className=" group p-2 rounded-full transition-all duration-300 ease-in-out hover:bg-[#E60023]"
        >
          <Pinterest className=" group-hover:text-white transition-all duration-300 ease-in-ou fill-current h-5 w-5" />
        </Link> */}
        {/* instagram */}
        {/* <Link
          href={"#"}
          className=" p-2 rounded-full transition-all duration-300 ease-in-out group bg-gradient-to-tr  hover:from-[#F58529]  hover:via-[#DD2A7B] hover:to-[#515BD4] "
        >
          <Instagram className=" group-hover:text-white transition-all duration-300 ease-in-out fill-current h-5 w-5" />
        </Link> */}

        {/* <Link
          href={"#"}
          className=" group p-2 rounded-full transition-all duration-300 ease-in-out hover:bg-[#FF0000]"
        >
          <Youtube className=" group-hover:text-white transition-all duration-300 ease-in-out fill-current h-5 w-5" />
        </Link> */}
        {/* whatsapp */}
        <Link
          href="/"
          target="_blank"
          className=" group p-2 rounded-full transition-all duration-300 ease-in-out hover:bg-[#25D366]"
        >
          <Whatsapp className=" group-hover:text-white transition-all duration-300 ease-in-out fill-current h-5 w-5" />
        </Link>

        <Link
          target="_blank"
          href={"/"}
          className=" group p-2 rounded-full transition-all duration-300 ease-in-out  bg-gradient-to-r hover:from-[#25F4EE] hover:via-black hover:to-[#FF0050]"
        >
          <Ticktok className=" group-hover:text-white transition-all duration-300 ease-in-out fill-current h-5 w-5" />
        </Link>
      </div>
      <div className=" max-w-screen-lg w-full mx-auto">
        <h2 className=" text-center uppercase h2">Contact </h2>
        <div className=" flex flex-row flex-wrap gap-4 justify-center space-x-2 items-center">
          <Link
            href={"#"}
            className=" text-BAccent hover:text-slate-500 transition-all duration-300 ease-in-out h6 font-light text-center"
          >
            admin@goifoundation.com
          </Link>{" "}
          <span className=" h-2 w-2 bg-slate-800 rounded-full" />
          <Link
            href={"#"}
            className=" text-BAccent hover:text-slate-500 transition-all duration-300 ease-in-out h6 font-light text-center"
          >
            contact@goifoundation.com
          </Link>{" "}
          <span className=" h-2 w-2 bg-slate-800 rounded-full" />
          <Link
            href={"#"}
            className=" text-BAccent hover:text-slate-500 transition-all duration-300 ease-in-out h6 font-light text-center"
          >
            donations@goifoundation.com
          </Link>{" "}
          <span className=" h-2 w-2 bg-slate-800 rounded-full" />
          <Link
            href={"#"}
            className=" text-BAccent hover:text-slate-500 transition-all duration-300 ease-in-out h6 font-light text-center"
          >
            volunteers@goifoundation.com
          </Link>{" "}
          {/* <span className=" h-2 w-2 bg-slate-800 rounded-full" /> */}
        </div>
      </div>

      <div className=" max-w-screen-lg mt-10 w-full mx-auto">
        <h2 className=" text-center uppercase h2">Address </h2>
        <p className="p2 text-center mt-3">
          Address:** 2, 3323 Centennial Drive, Saskatoon, Saskatchewan
        </p>
      </div>
      <div className=" max-w-screen-lg mt-10 w-full mx-auto">
        <h2 className=" text-center uppercase h2">**Email & Phone** </h2>
        <p className="p2 text-center mt-3">
          +1639-997-8267 / +1639-999-7897 <br /> easy for inquiries.
        </p>
      </div>
    </div>
  );
}
