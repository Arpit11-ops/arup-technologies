"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/*
 * Adapted from Magic UI Animated List by Dillion Verma on 21st.dev.
 * https://21st.dev/@dillionverma/components/animated-list
 * https://magicui.design/r/animated-list.json
 *
 * MIT License
 * Copyright (c) Magic UI
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const variants = {
  initial: { opacity: .75, scale: .98, y: 5 },
  entered: { opacity: 1, scale: 1, y: 0 },
};

export function AnimatedList({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.ol
      aria-label={label}
      className={className}
      initial={reduceMotion ? false : "initial"}
      animate={reduceMotion ? "entered" : undefined}
      whileInView="entered"
      viewport={{ once: true, amount: .3 }}
    >
      {Children.map(children, (child, index) => (
        <motion.li
          variants={variants}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 350, damping: 40, delay: index * .19 }}
        >
          {child}
        </motion.li>
      ))}
    </motion.ol>
  );
}
