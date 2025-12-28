"use client";
import {
  CheckIcon,
  CreditCardIcon,
  DollarSign,
  InfoIcon,
  Lock,
  MailIcon,
  SearchIcon,
  StarIcon,
} from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useContext } from "react";
import { ContextProvider } from "@/contexts/context";
import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function Hero() {
  const { price, setPrice } = useContext(ContextProvider);

  return (
    <div className=" gap-10 pt-14  grid md:grid-cols-2 grid-cols-1 bg-BAccent    ">
      <div className=" px-5   mt-10">
        <div className=" mx-auto max-w-[40ch] flex flex-col">
          <h1 className=" mx-auto   text-white text-center h1 ">
            {" "}
            Uplifting the Vulnerable, Sharing Hope Across Globe{" "}
          </h1>
          <p className=" mx-auto  p2 font-light mt-2 text-center  text-white">
            RAH Vision Ministries is dedicated to relieving poverty, reducing
            isolation, and sharing the love of Jesus through compassionate
            service.
          </p>
        </div>
        <form
          id="money"
          className="  max-w-[400px] mx-auto flex flex-col bg-white mt-10 rounded-sm "
        >
          <div className=" bg-slate-100 border-b p-5">
            <p className="p2 uppercase text-center">
              {" "}
              ENTER AN AMOUNT TO GIVE{" "}
            </p>
          </div>
          <div className=" pb-4 px-6">
            <div className=" my-4">
              <InputGroup className=" h-14">
                <InputGroupInput
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  type="number"
                  placeholder="Amount"
                />
                <InputGroupAddon>
                  <DollarSign />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">
                  <p className=" uppercase p2">USD</p>
                </InputGroupAddon>
              </InputGroup>
            </div>
            <Button size={"lg"} className="w-full ">
              GIVE
            </Button>
          </div>
          <div className="  border-dashed my-2 border border-slate-300 " />
          <div className=" pb-5 px-6 mt-6">
            <p className=" text-center text-slate-800 h6 ">
              It only takes $40 to bring 1 person love
            </p>
          </div>
        </form>
        <div className=" ">
          <p className=" flex mx-auto    h6 text-white  my-3 text-center max-w-[40ch]">
            <span>
              {" "}
              <Lock className=" h-4  w-4 mr-[2px] " />
            </span>{" "}
            Secure Payment · Donations are processed securely by Stripe.
          </p>
        </div>
      </div>
      <div className=" border ">
        <div className=" relative w-full aspect-square ">
          <Image
            src={"/hero1.jpg"}
            alt="mover"
            fill
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
