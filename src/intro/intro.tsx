import { useRef } from "react";
import { TbArrowRight } from "react-icons/tb";

import { Layout } from "../layout/layout";

import { Faces, FacesHandle } from "./faces";

export interface IntroProps {
  onStart: () => void;
}

export function Intro({ onStart }: IntroProps) {
  const facesRef = useRef<FacesHandle>(null);

  return (
    <Layout
      preview={<Faces ref={facesRef} />}
      editor={
        <div className="root-transition w-full h-full flex flex-col justify-center desktop:text-end desktop:items-end gap-8 p-8 lg:p-16">
          <h1 className="text-6xl md:text-7xl font-bold text-slate-800 font-title">
            Agori Avatars
          </h1>
          <p className="text-2xl md:text-3xl text-slate-600 font-light">
            Create your own unique avatars! Express your personality with a fun
            and colorful design.
          </p>
          <div>
            <button
              onClick={() => {
                if (!facesRef.current) {
                  return;
                }

                facesRef.current.exit();
                onStart();
              }}
              className="rounded-xl px-8 py-3 text-3xl text-white bg-primary-500 hover:bg-primary-600 active:bg-primary-700 font-title"
            >
              <span className="flex flex-row gap-4 items-center">
                Start!
                <TbArrowRight />
              </span>
            </button>
          </div>

          <p className="text-slate-600">
            By{" "}
            <a
              href="https://www.aldr.io"
              target="_blank"
              className="underline font-bold hover:text-primary-500"
            >
              Brandon Aldrich
            </a>
          </p>
        </div>
      }
    />
  );
}
