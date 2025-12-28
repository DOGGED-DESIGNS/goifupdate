"use client";
import * as React from "react";
import Image from "next/image";

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Bank, Wire } from "./svgs";
import { Button } from "./ui/button";
import Bankalert from "./dialogs/Bankalert";
import Wirealert from "./dialogs/Wirealert";

export interface Artwork {
  artist: string;
  art: string;
}

export const works: Artwork[] = [
  {
    artist: "Ornella Binni",
    art: "/detail1.jpg",
  },
  {
    artist: "Tom Byrom",
    art: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80",
  },
  {
    artist: "Vladimir Malyavko",
    art: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80",
  },
];

export function Bankdetails() {
  return (
    <div className="px-1 ">
      <h1 className="   mx-auto max-w-[20ch] h1 uppercase  text-center my-11">
        More Ways to Give
      </h1>
      {/* modal for details */}

      <ScrollArea className=" md:w-[1000px]  pr-1   w-screen  items-center flex mx-auto rounded-md  whitespace-nowrap">
        <div className="flex md:justify-center max-w-screen-lg mx-auto  space-x-4 p-4">
          <figure className="shrink-0">
            <div className="group relative overflow-hidden rounded-md">
              <Image
                src={"/detail1.jpg"}
                alt={`Photo`}
                className="aspect-[3/4] h-fit w-fit object-cover"
                width={200}
                height={200}
              />
              <div className=" flex gap-6 items-center absolute left-1 bottom-5 right-2 rounded-lg py-2 px-3 bg-black/70">
                <div className=" p-2 rounded-full  border-white border">
                  <Bank className="fill-current text-primary w-6 h-6" />
                </div>
                <p className=" p2 uppercase text-white"> Bank Transfer</p>
              </div>
              {/* this is the details section */}

              <div className="group-hover:opacity-100  flex opacity-0 duration-300 transition-all  ease-in-out  absolute p-5 flex-col    inset-0 bg-zinc-800 z-30">
                <div>
                  <h2 className=" mt-auto h2 text-white uppercase ">
                    Give By Bank <br /> Transfer
                  </h2>

                  {/* <p className="  whitespace-normal p2 text-zinc-400 my-2">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. A
                  </p> */}

                  <Wirealert />

                  {/* <Button className=" mt-4 uppercase " size={"lg"}>
                    {" "}
                    Get Details
                  </Button> */}
                </div>
              </div>
            </div>
          </figure>
          <figure className="shrink-0">
            <div className="duration-300 transition-all  ease-in-out group relative overflow-hidden rounded-md">
              <Image
                src={"/detail2.jpg"}
                alt={`Photo`}
                className="aspect-[3/4] h-fit w-fit object-cover"
                width={200}
                height={200}
              />
              {/* beginning of hover */}
              <div className=" flex gap-6 items-center absolute left-1 bottom-5 right-2 rounded-lg py-2 px-3 bg-black/70">
                <div className=" p-2 rounded-full  border-white border">
                  <Wire className="fill-current text-primary w-6 h-6" />
                </div>
                <p className=" p2 uppercase text-white"> Wire Transfer</p>
              </div>
              {/* this is the details section */}

              <div className="group-hover:opacity-100  flex opacity-0 duration-300 transition-all  ease-in-out  absolute p-5 flex-col    inset-0 bg-zinc-800 z-30">
                <div>
                  <h2 className=" mt-auto h2 text-white uppercase ">
                    Give By Wire <br /> Transfer
                  </h2>

                  {/* <p className="  whitespace-normal p2 text-zinc-400 my-2">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. A
                  </p> */}

                  <Bankalert />

                  {/* <Button className=" mt-4 uppercase " size={"lg"}>
                    {" "}
                    Get Details
                  </Button> */}
                </div>
              </div>
              {/* END OF HOVER */}
            </div>
          </figure>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
