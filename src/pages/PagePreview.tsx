import { motion } from "framer-motion";
import { Bubbles, Wave } from "../Ocean";
import type { ReactNode } from "react";

export function OceanPage({ children }: { children: ReactNode }) {
  return (
    <section className="ocean-page">
      <div className="water night" />
      <div className="water day" />
      <div className="rays" />
      <Bubbles />
      <motion.div
        className="wrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.24 }}
      >
        {children}
      </motion.div>
      <div className="tide">
        <Wave variant="seabed" />
      </div>
    </section>
  );
}

export default function PagePreview({ title }: { title: string }) {
  return (
    <OceanPage>
      <div className="route-preview">
        <div className="label">Local development preview</div>
        <h1>{title}</h1>
        <p>This page is under development.</p>
      </div>
    </OceanPage>
  );
}
