"use client";
import Involve from "@/components/Involve";
import MaxWrapper from "@/components/MaxWrapper";
import { Hundred, Prove } from "@/components/svgs";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

export default function page() {
  return (
    <MaxWrapper>
      <Involve />

      <div className=" px-3 max-w-screen-lg  mx-auto w-full my-10">
        <h1 className=" text-center h1">You Have Our Word and More</h1>
        <p className=" p2 mt-3 text-center">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
          dignissimos architecto libero vel quibusdam nulla ex quae illum fuga
          deserunt aspernatur earum vitae facilis voluptatum officia ut iure
          cupiditate, iste tenetur minima eaque! Vero, maiores? Vel veritatis
          corporis exercitationem magni!
        </p>
      </div>

      <div className="py-8 max-w-screen-lg mx-auto grid grid-cols-1   md:grid-cols-2 gap-10 px-3">
        <div>
          <div className=" flex flex-col">
            <div className=" mx-auto">
              <Hundred className="w-40 h-40 " />
            </div>

            <h1 className=" h2 font-semibold text-center my-2 uppercase">
              We Give 100 percent
            </h1>

            <p className=" text-center mt-2">
              {" "}
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
              eligendi consequatur officiis ducimus saepe repellat quas expedita
              in distinctio assumenda dolore eius, iusto, voluptatem, quae id
              fugit. Ut, fugiat quia.{" "}
            </p>
          </div>
        </div>
        <div>
          <div className=" flex flex-col">
            <div className=" mx-auto">
              <Prove className="w-40 h-40 " />
            </div>

            <h1 className=" h2 font-semibold text-center my-2 uppercase">
              We Give 100 percent
            </h1>

            <p className=" text-center mt-2">
              {" "}
              give me a good write up on this one two linner We Give 100 percent
              this is subheading for may foundation trying to tell them that we
              give 100 percent of our donation money
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl px-3  w-full py-10 mx-auto">
        <h1 className=" text-center capitalize h1">Pictures from the field</h1>
        <p className=" p2 mt-2 text-center">
          The people we served are filled with some of the most tragic stories
          you have ever heard.
        </p>

        {/* stores and images */}
        <div className=" mt-10 grid grid-cols-1 gap-10  md:grid-cols-3">
          <div>
            <div className=" rounded-lg overflow-hidden relative w-full aspect-square">
              <Image
                alt="image"
                fill
                src={"/main2.jpg"}
                className="w-full h-full object-cover  object-top "
              />
            </div>
            {/* <h2> province</h2> */}
          </div>
          <div>
            <div className=" rounded-lg overflow-hidden relative w-full aspect-square">
              <Image
                alt="image"
                fill
                src={"/main2.jpg"}
                className="w-full h-full object-cover  object-top "
              />
            </div>
            {/* <h2> province</h2> */}
          </div>
          <div>
            <div className=" rounded-lg overflow-hidden relative w-full aspect-square">
              <Image
                alt="image"
                fill
                src={"/main2.jpg"}
                className="w-full h-full object-cover  object-top "
              />
            </div>
            {/* <h2> province</h2> */}
          </div>
        </div>
        <div className=" flex ">
          <Button
            variant={"outline"}
            size={"lg"}
            className=" p2 font-bold border-primary mx-auto bg-transparent my-10"
          >
            {" "}
            Load More
          </Button>
        </div>
      </div>
    </MaxWrapper>
  );
}
