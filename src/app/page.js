"use client"
import Header from "./header";
import Container1 from "./container1";
import Container2 from "./container2";
import Container3 from "./container3";
import { useState } from "react";

export default function Home() {

  const [isNavbarActive, setIsNavbarActive] = useState(false);

  return (
    <div className="bg-zinc-50 font-sans">
      <main className="flex w-full flex-col sm:items-start">
        <Header isNavbarActive={isNavbarActive} setIsNavbarActive={setIsNavbarActive} />
        <Container1 />
        <Container2 />
        <Container3 />
      </main>
    </div>
  );
}
