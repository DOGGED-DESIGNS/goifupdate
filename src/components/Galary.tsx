import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";

export default function Galary() {
  return (
    <div className=" flex flex-col  ">
      <div className="  py-20">
        <div className="  max-w-screen-lg mx-auto px-6">
          <h1 className=" h1 text-center uppercase">
            <span className=" after:h-2 inline-block after:w-full   after:contents-['']  after:bg-primary/70 relative after:absolute md:after:h-4 after:top-[85%] after:left-0 after:-z-10 after:-translate-y-full ">
              {" "}
              Homeless
            </span>{" "}
            Outreach Program{" "}
          </h1>
          <p className=" font-light p2 mt-4 text-center">
            {" "}
            Through our outreach, we support seniors by reducing social
            isolation and promoting wellness, while also providing educational
            opportunities such as life skills, vocational training, and
            reintegration support. We offer spiritual care through prayer,
            mentorship, and the distribution of uplifting literature to restore
            hope and dignity.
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
            HEAR MORE IMPACT STORIES
          </Button>
        </div>
      </div>
    </div>
  );
}
