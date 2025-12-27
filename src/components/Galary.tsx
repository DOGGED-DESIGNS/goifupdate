import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";

export default function Galary() {
  return (
    <div className=" flex flex-col  ">
      <div className="  py-20">
        <div className="  max-w-screen-lg mx-auto px-6">
          <h1 className=" h1 text-center"> USP WRITEUP </h1>
          <p className=" font-light p2 mt-4 text-center">
            {" "}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut
            reiciendis consequatur similique porro perferendis libero quo iusto
            itaque autem ullam nesciunt ex laboriosam, dolores quaerat
            exercitationem. Ex eius itaque tenetur!
          </p>
        </div>

        <div
          className="w-full mt-10
          gap-1  grid grid-cols-1 md:grid-cols-3 "
        >
          <div className="bg-primary">
            <div className=" hover:after:from-black/10 group  duration-300 transition-all  ease-in-out  after:inset-0 after:bg-gradient-to-t  after:absolute after:contents-[''] after:from-black after:z-10  relative w-full aspect-[9/12] ">
              <Image
                fill
                className=" group-hover:scale-[0.98] duration-300 transition-all  ease-in-out w-full h-full object-cover object-top"
                src={"/main1.jpg"}
                alt="image"
              />
            </div>
          </div>
          <div className="bg-primary">
            <div className=" hover:after:from-black/10 group  duration-300 transition-all  ease-in-out  after:inset-0 after:bg-gradient-to-t  after:absolute after:contents-[''] after:from-black after:z-10  relative w-full aspect-[9/12] ">
              <Image
                fill
                className=" group-hover:scale-[0.98] duration-300 transition-all  ease-in-out w-full h-full object-cover object-top"
                src={"/main2.jpg"}
                alt="image"
              />
            </div>
          </div>
          <div className="bg-primary">
            <div className=" hover:after:from-black/10 group  duration-300 transition-all  ease-in-out  after:inset-0 after:bg-gradient-to-t  after:absolute after:contents-[''] after:from-black after:z-10  relative w-full aspect-[9/12] ">
              <Image
                fill
                className=" group-hover:scale-[0.98] duration-300 transition-all  ease-in-out w-full h-full object-cover object-top"
                src={"/main3.jpg"}
                alt="image"
              />
            </div>
          </div>
        </div>
        {/* this is the load more section */}
        <div className=" mt-10 flex">
          <Button
            variant={"outline"}
            className=" border-primary  bg-transparent  mx-auto "
          >
            {" "}
            LOAD MORE
          </Button>
        </div>
      </div>
    </div>
  );
}
