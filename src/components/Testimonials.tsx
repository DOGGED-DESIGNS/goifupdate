"use client";
import React from "react";
import { motion } from "motion/react";
import {
  Bar,
  Borehole,
  Construct,
  Drawing,
  Estate,
  Export,
  Import,
  Piggery,
  Sales,
  Survey,
  Urban,
} from "./svgs";

const mover: { name: string; img: string }[] = [
  {
    name: "Tenneh Garlimah Community Volunteer",
    img: "RAH Vision Ministries has truly changed lives on the streets of Saskatoon. Their outreach goes beyond food and supplies — they bring dignity, compassion, and real hope to people who feel forgotten.",
  },
  {
    name: "Sarah Johnson, Resident of Saskatoon",
    img: "Seeing the team out on cold nights, handing out care kits with essentials and a friendly smile, reminds me what true community support looks like. I’m grateful for the love and encouragement they give to our unhoused neighbours.",
  },
  {
    name: "Aaron W., Outreach Participant",
    img: "When I first met RAH Vision Ministries, I was struggling with homelessness. Their support didn’t just provide food and clothing — they helped me believe there was a future worth fighting for",
  },
  {
    name: "Derek, Entrepreneur",
    img: "As a local business owner, I’ve seen firsthand how RAH Vision Ministries brings people together. Their events and outreach efforts strengthen our community and remind everyone that every person matters.",
  },
  {
    name: "RAquile, Supporter",
    img: "The care, respect, and dignity RAH Vision Ministries offers the most vulnerable in Saskatoon is inspiring. They are a true beacon of hope in our city.",
  },
];

export default function Testimonials() {
  return (
    <div className=" my-10 bg-BAccent py-20  ">
      <h1 className="h1 text-center mx-auto text-white md:text-[55px] md:leading-[70px]  capitalize max-w-[30ch] ">
        {" "}
        Testimonies of People Rah visions has impacted
      </h1>

      <div className=" mt-10">
        <div className="p-4 relative     w-full mx-auto overflow-x-hidden">
          {/* this is the left */}
          <div className="z-10 absolute top-0 left-0 h-full w-[13%] bg-gradient-to-r  from-BAccent " />
          {/* fot the buttom */}
          <div className="z-10 absolute  top-[75%] h-[25%] w-full bg-gradient-to-t  from-BAccent " />
          {/* this is the right */}
          <div className="z-10 absolute top-0 right-0 h-full w-[13%] bg-gradient-to-l  from-BAccent " />

          <div />
          <motion.div
            className="flex  gap-10 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              ease: "linear",
              duration: 100,
              repeat: Infinity,
            }}
          >
            {[...mover, ...mover].map((info, index) => (
              <div
                key={index}
                className=" bg-white w-60 p-4   justify-center items-center flex flex-col  gap-2  "
              >
                <h1 className=" h6 text-center font-light">{info.img}</h1>
                <p className=" uppercase   max-w-[14ch] text-center mt-5 break-words h6 m-0 ">
                  {info.name}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
