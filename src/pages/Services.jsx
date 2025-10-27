import React from "react";
import ServiceCard from "../components/ServiceCard";
export default function Services() {
  return (
    <div className="container-max px-6 py-20">
      <h1 className="text-3xl font-bold mb-6">Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ServiceCard title="Web Development">
          Modern frontends, SSR, fast perf.
        </ServiceCard>
        <ServiceCard title="Mobile Apps">
          React Native apps and mobile design.
        </ServiceCard>
        <ServiceCard title="Design Systems">
          Reusable components & tokens.
        </ServiceCard>
      </div>
    </div>
  );
}
