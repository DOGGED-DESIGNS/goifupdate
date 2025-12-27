import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";

export default function Donate() {
  return (
    <div className=" max-w-screen-lg my-20 px-3 flex mx-auto flex-col  ">
      <div className="grid  items-center grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <h1 className=" h1 text-center"> USP WRITEUP </h1>
          <p className=" font-light p2 mt-4 text-center">
            {" "}
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut
            reiciendis consequatur similique porro perferendis libero quo iusto
            itaque autem ullam nesciunt ex laboriosam, dolores quaerat
            exercitationem. Ex eius itaque tenetur!
          </p>

          <div className=" my-10 flex flex-col">
            <Button size={"lg"} className=" mx-auto rounded-none">
              {" "}
              DONATE{" "}
            </Button>
          </div>
        </div>

        <div>
          <div className=" relative w-full  rounded-3xl overflow-hidden  aspect-square ">
            <Image
              alt="image"
              fill
              src={"/Donate.jpg"}
              className=" rounded-lg overflow-hidden w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
