import { useState } from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";

import { Intro } from "../intro/intro";
import { Designer } from "../designer/designer";

import "./app.css";

/**
 * The main app
 */
export function App() {
  const [inIntro, setInIntro] = useState(true);


  return (
    <TransitionGroup>
      {inIntro ? (
        <CSSTransition key="intro" classNames="fade" timeout={500}>
          <Intro onStart={() => setInIntro(false)} />
        </CSSTransition>
      ) : (
        <CSSTransition key="designer" classNames="fade" timeout={1000}>
          <Designer />
        </CSSTransition>
      )}
    </TransitionGroup>
  );
}
