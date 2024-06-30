import { useRef } from "react";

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
        <div className="root-transition w-full h-full flex flex-col justify-center desktop:text-end desktop:items-end gap-8 p-16">
          <h1 className="text-8xl font-black wght-800">Agori Avatars</h1>
          <p className="text-3xl">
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
              className="font-bold rounded-xl px-8 py-3 text-3xl text-white bg-primary-500 hover:bg-primary-600 active:bg-primary-700"
            >
              Start
            </button>
          </div>

          <p>
            By{" "}
            <a
              href="https://www.aldr.io"
              target="_blank"
              className="underline font-bold hover:text-purple-800"
            >
              Brandon Aldrich
            </a>
          </p>
        </div>
      }
    />
  );
}
