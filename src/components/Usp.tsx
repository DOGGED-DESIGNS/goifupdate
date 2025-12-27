import Image from "next/image";
import React from "react";

export default function Usp() {
  return (
    <div className=" flex flex-col px-3  ">
      <div className=" max-w-screen-lg mx-auto px-6 py-20">
        <h1 className=" max-w-prose h1 text-center">
          {" "}
          Our Promise to Donors and Supporters{" "}
        </h1>
        <p className=" max-w-prose font-light p2 mt-4 text-center">
          {" "}
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut reiciendis
          consequatur similique porro perferendis libero quo iusto itaque autem
          ullam nesciunt ex laboriosam, dolores quaerat exercitationem. Ex eius
          itaque tenetur!
        </p>

        <div className=" w-full aspect-[8/4] relative mx-auto rounded-3xl overflow-hidden  mt-10">
          <Image
            fill
            src={"/img3.jpg"}
            alt="image"
            className=" w-full h-full object-cover object-top "
          />
        </div>
      </div>
    </div>
  );
}
