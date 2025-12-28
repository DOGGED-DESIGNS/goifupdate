"use client";
import Involve from "@/components/Involve";
import MaxWrapper from "@/components/MaxWrapper";
import { Hundred, Prove } from "@/components/svgs";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Loader, Loader2 } from "lucide-react";

export default function Page() {
  const fetcher = async ({ pageParam = 1 }) => {
    const res = await fetch(
      `https://www.rahvisionministries.com/api/draw?page=${pageParam}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );

    if (!res.ok) throw new Error("Failed to fetch");

    return res.json(); // { items: [...], nextPage: number | undefined }
  };

  //   useEffect(() => {
  //     fetcher();
  //   }, []);

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["infinit"],
    queryFn: fetcher,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
  return (
    <MaxWrapper>
      <Involve />

      <div className=" px-3 max-w-screen-lg  mx-auto w-full my-10">
        <h1 className=" text-center h1">You Have Our Word and More</h1>
        <p className=" p2 mt-3 text-center">
          You can trust that we handle every donation with transparency and
          accountability. We clearly show how funds are used and the impact they
          create. Our processes are built on integrity, not assumptions or
          hidden practices. We remain committed to earning your trust through
          consistent, responsible action.
        </p>
      </div>

      <div className="py-8 max-w-screen-lg mx-auto grid grid-cols-1   md:grid-cols-2 gap-10 px-3">
        <div>
          <div className=" flex flex-col">
            <div className=" mx-auto">
              <Hundred className="w-40 h-40 " />
            </div>

            <h1 className=" h2 font-semibold text-center my-2 uppercase">
              We Give 100%
            </h1>

            <p className=" text-center mt-2">
              Every donation goes directly to the cause—100% of your support is
              used to serve lives in need. We ensure transparency, integrity,
              and maximum impact with every gift you give.
            </p>
          </div>
        </div>
        <div>
          <div className=" flex flex-col">
            <div className=" mx-auto">
              <Prove className="w-40 h-40 " />
            </div>

            <h1 className=" h2 font-semibold text-center my-2 uppercase">
              We Prove it
            </h1>

            <p className=" text-center mt-2">
              {" "}
              We show exactly how your donations are used through transparent
              reporting and real-world impact. Every result you see reflects
              lives changed.
            </p>
          </div>
        </div>
      </div>

      <div id="impact" className="max-w-screen-xl px-3  w-full py-10 mx-auto">
        <h1 className=" text-center capitalize h1">Pictures from the field</h1>
        <p className=" p2 mt-2 text-center">
          The people we served are filled with some of the most tragic stories
          you have ever heard.
        </p>

        {/* stores and images */}

        {isLoading && (
          <div className=" my-4  w-full flex">
            <div className=" space-x-2 mx-auto">
              <Loader2 className=" text-primary mx-auto animate-spin" />{" "}
              LOADING..
            </div>{" "}
          </div>
        )}
        {error && (
          <div>
            {" "}
            <p className=" text-red-800 p2 uppercase text-center  ">
              {" "}
              Something went wrong{" "}
            </p>{" "}
          </div>
        )}

        <div className=" mt-10 grid grid-cols-1 gap-10  md:grid-cols-3">
          {data?.pages.map((page) =>
            page.items.map((item: any) => (
              <>
                <div>
                  <div className=" rounded-lg overflow-hidden relative w-full aspect-square">
                    <Image
                      alt="image"
                      fill
                      src={item.url}
                      className="w-full h-full object-cover  object-top "
                    />
                  </div>
                  <h2 className=" text-center mt-2 p uppercase">
                    {" "}
                    {item.des}{" "}
                  </h2>
                </div>
              </>
            ))
          )}
        </div>

        {hasNextPage && (
          <div className=" mt-10 flex ">
            <Button
              variant={"outline"}
              size={"lg"}
              className=" mx-auto border-primary text-primary p2 font-bold rounded-none"
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
            >
              {isFetchingNextPage ? (
                <>
                  {" "}
                  <Loader className=" text-primary animate-spin" /> Loadmore{" "}
                </>
              ) : (
                "Load More"
              )}
            </Button>
          </div>
        )}
      </div>
    </MaxWrapper>
  );
}
