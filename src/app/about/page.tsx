import MaxWrapper from "@/components/MaxWrapper";
import Image from "next/image";
import React from "react";

export default function page() {
  return (
    <MaxWrapper>
      <div className=" max-w-screen-lg mt-36 px-2 w-full  mx-auto">
        <p className=" text-center p2 text-BAccent uppercase"> ABOUT US</p>
        <h2 className=" text-center  h1 font-medium mt-4">
          {" "}
          RAH Vision Ministries is dedicated to relieving poverty, reducing
          isolation, and sharing the love of Jesus through compassionate
          service.{" "}
        </h2>

        <div className=" grid gap-20 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className=" flex">
              <div className=" border   mx-auto    my-5 border-primary px-6 py-1">
                <p className=" text-center font-semibold mx-auto uppercase p2">
                  Educational Programs
                </p>
              </div>
            </div>
            <div className=" rounded-xl overflow-hidden relative w-full aspect-square">
              <Image
                fill
                className=" w-full h-full object-cover object-top"
                alt="image"
                src={"/main1.jpg"}
              />
            </div>
          </div>
          <div>
            <div className=" flex">
              <div className=" border   mx-auto    my-5 border-primary px-6 py-1">
                <p className=" text-center font-semibold mx-auto uppercase p2">
                  Senior Support Programs
                </p>
              </div>
            </div>
            <div className=" rounded-xl overflow-hidden relative w-full aspect-square">
              <Image
                fill
                className=" w-full h-full object-cover object-top"
                alt="image"
                src={"/senior.jpg"}
              />
            </div>
          </div>
          <div>
            <div className=" flex">
              <div className=" border   mx-auto    my-5 border-primary px-6 py-1">
                <p className=" text-center font-semibold  mx-auto uppercase font-semibold p2">
                  Spiritual Care and uplifting
                </p>
              </div>
            </div>
            <div className=" rounded-xl overflow-hidden relative w-full aspect-square">
              <Image
                fill
                className=" w-full h-full object-cover object-top"
                alt="image"
                src={"/main2.jpg"}
              />
            </div>
          </div>
          <div>
            <div className=" flex">
              <div className=" border   mx-auto    my-5 border-primary px-6 py-1">
                <p className=" text-center font-semibold  mx-auto uppercase p2">
                  Homeless Outreach
                </p>
              </div>
            </div>
            <div className=" rounded-xl overflow-hidden relative w-full aspect-square">
              <Image
                fill
                className=" w-full h-full object-cover object-top"
                alt="image"
                src={"/donateimg.jpg"}
              />
            </div>
          </div>
        </div>
      </div>

      {/* mission vission and history */}

      <div className=" mt-20 px-3 py-12  grid grid-cols-1 md:grid-cols-3  gap-10 ">
        <div>
          <div className=" mx-auto bg-primary  rounded-full border-black h-12 w-12 border-2 flex text-center justify-center ">
            <div className="  flex items-center justify-center  ">
              <p className="  text-center p2 font-bold p-0 ">1</p>
            </div>
          </div>

          <div className=" ">
            <h1 className="  h2 font-bold mt-8   text-center ">Our Story</h1>
            <p className=" p2 mt-3 text-center ">
              Founded on the principles of compassion, faith, and service, in
              the year 2024 and became a legal entity in the yeara 2025 **Rah
              Vision Ministries** exists to uplift vulnerable communities across
              Canada. Recognizing the challenges faced by homeless individuals,
              seniors, and low-income families, we are committed to providing
              not just immediate relief but also long-term support that restores
              hope and dignity.
            </p>
          </div>
        </div>
        <div>
          <div className=" mx-auto bg-primary  rounded-full border-black h-12 w-12 border-2 flex text-center justify-center ">
            <div className="  flex items-center justify-center  ">
              <p className="  text-center p2 font-bold p-0 ">2</p>
            </div>
          </div>

          <div className=" ">
            <h1 className="  h2 font-bold mt-8 text-center ">
              Our Mission In Action
            </h1>
            <p className=" p2 mt-3 text-center ">
              Through a combination of direct services, community programs, and
              spiritual guidance, Rah Vision Ministries works to alleviate
              poverty, reduce social isolation, and empower individuals to
              rebuild their lives. From providing food, clothing, and shelter to
              offering life-skills training, vocational programs, and spiritual
              care, we aim to meet both practical and emotional needs.
            </p>
          </div>
        </div>
        <div>
          <div className=" mx-auto bg-primary  rounded-full border-black h-12 w-12 border-2 flex text-center justify-center ">
            <div className="  flex items-center justify-center  ">
              <p className="  text-center p2 font-bold p-0 ">3</p>
            </div>
          </div>

          <div className=" ">
            <h1 className="  h2 font-bold mt-8 text-center ">Our Vission</h1>
            <p className=" p2 mt-3 text-center ">
              We envision a compassionate Canada where vulnerable populations
              are supported, valued, and empowered to thrive, fostering
              stronger, healthier communities through love, service, and
              spiritual care.
            </p>
          </div>
        </div>
      </div>

      {/* meet the comunity changing lives */}

      <div className=" max-w-screen-lg px-3 mx-auto w-full">
        <h1 className=" text-center my-4  md:my-10 h1 font-semibold md:leading-[60px] md:text-[55px]">
          {" "}
          Meet the Community Changing Lives
        </h1>
        <div className=" pt-10 pb-20 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className=" w-full aspect-square bg-white">
              <div className=" relative w-full aspect-square rounded-full my-5">
                <Image
                  src={"/founders.jpg"}
                  alt="img"
                  className=" w-full h-full object-cover object-top "
                  fill
                />
              </div>
              <p className=" h2 text-center uppercase">Founders</p>
            </div>
          </div>
          <div>
            <div className=" w-full aspect-square bg-white">
              <div className=" relative w-full aspect-square rounded-full my-5">
                <Image
                  src={"/Dona.jpg"}
                  alt="img"
                  className=" w-full h-full object-cover object-top "
                  fill
                />
              </div>
              <p className=" h2 text-center uppercase">Dona</p>
            </div>
          </div>
          <div>
            <div className=" w-full aspect-square bg-white">
              <div className=" relative w-full aspect-square rounded-full my-5">
                <Image
                  src={"/joann.jpg"}
                  alt="img"
                  className=" w-full h-full object-cover object-top "
                  fill
                />
              </div>
              <p className=" h2 text-center uppercase">joann</p>
            </div>
          </div>
          <div>
            <div className=" w-full aspect-square bg-white">
              <div className=" relative w-full aspect-square rounded-full my-5">
                <Image
                  src={"/raquile.jpg"}
                  alt="img"
                  className=" w-full h-full object-cover object-top "
                  fill
                />
              </div>
              <p className=" h2 text-center uppercase">raquile</p>
            </div>
          </div>
          <div>
            <div className=" w-full aspect-square bg-white">
              <div className=" relative w-full aspect-square rounded-full my-5">
                <Image
                  src={"/Tenneh.jpg"}
                  alt="img"
                  className=" w-full h-full object-cover object-top "
                  fill
                />
              </div>
              <p className=" h2 text-center uppercase">Tenneh</p>
            </div>
          </div>
          <div>
            <div className=" w-full aspect-square bg-white">
              <div className=" relative w-full aspect-square rounded-full my-5">
                <Image
                  src={"/mayor.jpg"}
                  alt="img"
                  className=" w-full h-full object-cover object-top "
                  fill
                />
              </div>
              <p className=" h2 text-center uppercase">mayor</p>
            </div>
          </div>
          <div>
            <div className=" w-full aspect-square bg-white">
              <div className=" relative w-full aspect-square rounded-full my-5">
                <Image
                  src={"/teams.jpg"}
                  alt="img"
                  className=" w-full h-full object-cover object-top "
                  fill
                />
              </div>
              <p className=" h2 text-center uppercase">Team at work</p>
            </div>
          </div>
        </div>
      </div>
    </MaxWrapper>
  );
}
