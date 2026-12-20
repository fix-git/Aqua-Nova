"use client";
import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

// React Bits / BlurText, limited to whole words so Arabic letters stay joined.
export function BlurText({ text }) {
  const reduce = useReducedMotion();
  return (
    <span aria-label={text} className="block">
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={false}
          animate={
            reduce
              ? {}
              : {
                  filter: ["blur(6px)", "blur(0px)"],
                  y: [12, 0],
                  opacity: [0.55, 1],
                }
          }
          transition={{
            duration: 0.55,
            delay: i * 0.08,
            ease: [0.33, 1, 0.68, 1],
          }}
        >
          {i ? "\u00a0" : ""}
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// Hover.dev / Reveal Links. Move the entire phrase for RTL.
export function RevealLink({ href, children, ...rest }) {
  return (
    <motion.a
      href={href}
      className="reveal"
      initial="initial"
      whileHover="hovered"
      whileFocus="hovered"
      {...rest}
    >
      {[0, 1].map((n) => (
        <motion.span
          key={n}
          aria-hidden={!!n}
          variants={{
            initial: { y: n * 100 + "%" },
            hovered: { y: (n - 1) * 100 + "%" },
          }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
        >
          {children}
        </motion.span>
      ))}
    </motion.a>
  );
}

// Magic UI / Shimmer Button
export function ShimmerButton({ children, href, ...props }) {
  const Tag = href ? "a" : "button";
  return (
    <Tag href={href} className="pill primary" {...props}>
      <span className="spark motion-reduce:hidden" aria-hidden>
        <span>
          <i />
        </span>
      </span>
      {children}
      <span className="backdrop" aria-hidden />
    </Tag>
  );
}

// Aceternity UI / Hover Border Gradient
const edges = ["50% 0%", "0% 50%", "50% 100%", "100% 50%"];
export function HoverBorderGradient({ children, ...props }) {
  const [side, setSide] = useState(0);
  const [hover, setHover] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (hover || reduced) return;
    const id = setInterval(() => setSide((i) => (i + 1) % 4), 1800);
    return () => clearInterval(id);
  }, [hover, reduced]);
  return (
    <button
      className="borderBtn"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...props}
    >
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full"
        animate={{
          background: hover
            ? "radial-gradient(80% 180% at 50% 50%, #f6821f, transparent)"
            : "radial-gradient(32% 65% at " +
              edges[side] +
              ", #f6821f, transparent)",
        }}
        transition={{ duration: hover ? 0.25 : 1.8, ease: "linear" }}
      />
      <span className="pill relative">{children}</span>
    </button>
  );
}

// Shadcnblocks / FAQ1 with Radix primitives
export function Faq1({ items }) {
  return (
    <section id="faq" className="wrap section">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-center mb-8">الأسئلة الشائعة</h1>
        <Accordion.Root type="single" collapsible dir="rtl">
          {items.map(([question, answer], i) => (
            <Accordion.Item
              key={i}
              value={"item-" + i}
              className="border-b border-current/15"
            >
              <Accordion.Header>
                <Accordion.Trigger className="question">
                  {question}
                  <Plus size={22} />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-6">
                <p>{answer}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
