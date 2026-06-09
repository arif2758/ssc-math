import React from "react";
import { Empty } from "antd";
import Link from "next/link";
import { Callout } from "nextra/components";

const EmptyComponets = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        transform: "translateY(-20%)",
      }}
    >
      {" "}
      <Callout type="warning" emoji="⚠️">
        <Empty
          description={
            <div>
              <p className="font-semibold text-2xl text-red-600 py-4">
                এই পেজটি এখন খালি!
              </p>
              <p className="text-white">
                এখনো কোন কন্টেন্ট যোগ করা হয়নি। আপনি অন্য কোনো পৃষ্ঠায় যেতে
                পারেন।
              </p>
            </div>
          }
        >
          <Link href={"/"} className="text-3xl font-bold">
            {" "}
            Home ➡️
          </Link>
        </Empty>
      </Callout>
    </div>
  );
};

export default EmptyComponets;
