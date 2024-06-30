import { useState } from "react";

import { Intro } from "../intro/intro";
import { Designer } from "../designer/designer";

/**
 * The main app
 */
export function App() {
  const [inIntro, setInIntro] = useState(true);

  if (inIntro) {
    return <Intro onStart={() => setInIntro(false)} />;
  } else {
    return <Designer />;
  }
}
