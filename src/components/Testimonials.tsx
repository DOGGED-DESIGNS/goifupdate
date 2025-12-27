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

const mover: { name: string; img: React.ReactNode }[] = [
  {
    name: "building drawings",
    img: <Drawing className=" w-20 h-20 fill-current text-primary" />,
  },
  {
    name: "Import of modern building materials",
    img: <Import className=" w-20 h-20 fill-current text-primary" />,
  },
  {
    name: "Export of modern building materials",
    img: <Export className=" w-20 h-20 fill-current text-primary" />,
  },
  {
    name: "building construction",
    img: <Construct className=" w-20 h-20 fill-current text-primary" />,
  },
  {
    name: "estate developer",
    img: <Estate className=" w-20 h-20 fill-current text-primary" />,
  },

  {
    name: "Land and geological survery",
    img: <Survey className=" w-20 h-20 fill-current text-primary" />,
  },
  {
    name: "Urban and Regional planning",
    img: <Urban className=" w-20 h-20 fill-current text-primary" />,
  },
  {
    name: "boreholes drilling and installation",
    img: <Borehole className=" w-20 h-20 fill-current text-primary" />,
  },
  {
    name: "sales of all kind of building materials",
    img: <Sales className=" w-20 h-20 fill-current text-primary" />,
  },
  {
    name: "piggery and agro",
    img: <Piggery className=" w-20 h-20 fill-current text-primary" />,
  },
  {
    name: "bar and restaurants",
    img: <Bar className=" w-20 h-20 fill-current text-primary" />,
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
                <h1 className=" h6 text-center font-light">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Fugiat odit doloribus, laborum quisquam non repellendus
                  adipisci repudiandae rerum totam tempora vero voluptatibus
                  sint asperiores officiis. Sunt quidem et officia illo.
                </h1>
                <p className=" uppercase   max-w-[14ch] text-center mt-5 break-words h6 m-0 ">
                  ABOKI NAME
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
