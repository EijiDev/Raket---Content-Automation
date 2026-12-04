"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const OrdersBoard = dynamic(() => import("./OrdersBoard"), { ssr: false });

/** Holds the space, and only loads the scroll animation when it is about to be seen. */
export function OrdersTrack() {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className="relative -mt-[10vh] h-[230vh] motion-reduce:mt-6 motion-reduce:h-auto motion-reduce:min-h-[38rem]"
    >
      {near && <OrdersBoard />}
    </div>
  );
}
