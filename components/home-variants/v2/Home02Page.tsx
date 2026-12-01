"use client";

import type { HomePageConfig } from "@/types/pageConfig";
import VariantShell from "../VariantShell";
import Home04 from "../v4/Home04";
import { Naqsh } from "../shared/Naqsh";
import { DolphinEmblem } from "../shared/Dolphin";
import { v1Display, v1Sans } from "../v1/font";
import "./home02.css";

/** Main page «/» (formerly /home02) — /home04 with a deeper Trastpay-blue hero (and the header that sits on it). */
export default function Home02Page({ initialConfig }: { initialConfig: HomePageConfig | null }) {
  return (
    <VariantShell
      initialConfig={initialConfig}
      theme={`hvh4 hvh4-deep ${v1Display.variable} ${v1Sans.variable}`}
      footerDecor={
        <>
          <Naqsh kind="girih" side="left" className="nq--footer" />
          <DolphinEmblem className="de--footer" />
        </>
      }
    >
      {(config) => <Home04 config={config} skin="hv4-deep" dolphin="dive" news="spotlight" naqsh="girih" mandala="half" />}
    </VariantShell>
  );
}
