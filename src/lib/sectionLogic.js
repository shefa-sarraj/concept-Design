import { useEffect, useReducer, useRef, useState } from 'react';

/**
 * Base class for a section's behaviour, kept from the approved design boards:
 * state lives on the instance, setState merges and re-renders, renderVals() returns
 * the values and handlers the markup uses.
 */
export class SectionLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
  }

  /** Connects the instance to its section element and to React's re-render. */
  attach(root, rerender) {
    this.root = root;
    this.rerender = rerender;
  }

  setState(patch) {
    const next = typeof patch === 'function' ? patch(this.state) : patch;
    this.state = { ...this.state, ...next };
    if (this.rerender) this.rerender();
  }
}

/**
 * Runs a SectionLogic class inside a component: one instance per mount, `root` pointing
 * at the section's element. componentDidMount waits until the section first comes into
 * view, so its opening animation (the count-up, the signature) plays when it is seen.
 */
export function useSectionLogic(LogicClass, props) {
  const [, rerender] = useReducer((n) => n + 1, 0);
  const [logic] = useState(() => new LogicClass(props));
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    logic.attach(el, rerender);
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      if (logic.componentDidMount) logic.componentDidMount();
    };
    let io;
    if (el && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            io.disconnect();
            start();
          }
        },
        { threshold: 0.35 },
      );
      io.observe(el);
    } else start();
    return () => {
      if (io) io.disconnect();
      if (started && logic.componentWillUnmount) logic.componentWillUnmount();
    };
  }, [logic, rerender]);

  return { v: logic.renderVals(), rootRef };
}
