import React from "react";
import { Wrench, PenTool, Box, Layers } from "lucide-react";
import ServiceCard from "../../ServiceCard/ServiceCard";

const services = [
  {
    icon: Wrench,
    title: "GDC & LPDC Die Manufacturing",
    description: "Precision gravity and low-pressure die casting dies, patterns, and core boxes with full methoding support.",
  },
  {
    icon: PenTool,
    title: "CAD-CAM Design & Simulation",
    description: "3D modeling, mold flow analysis, design optimization, and CNC programming.",
  },
  {
    icon: Layers,
    title: "Precision Castings",
    description: "High-quality castings for cylinder heads, alloy wheels, housings, and complex components with optimized methoding.",
  },
  {
    icon: Box,
    title: "Prototype, Trial & Production Support",
    description: "Tool trials, testing, corrections, and support until production approval.",
  },
  {
    icon: Wrench,
    title: "Special & Custom Tooling Solutions",
    description: "Custom tooling for complex components like cylinder heads and crankcases, plus modification & repair of existing dies.",
  },
];

export default function Services() {
  return (
    <section style={{
      maxWidth: "1280px",
      margin: "0 auto",
      padding: "3rem 1.25rem 4rem",
    }}>
      <div style={{ marginBottom: "2rem" }}>
        <span style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          marginBottom: "0.75rem",
          color: "#d97706",
          fontSize: "0.75rem",
          fontWeight: 800,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          background: "rgba(245,158,11,0.1)",
          border: "1px solid rgba(245,158,11,0.25)",
          padding: "0.35rem 0.85rem",
          borderRadius: "9999px",
        }}>
          What we offer
        </span>
        <h2 style={{
          color: "#1a2e4a",
          fontSize: "clamp(1.6rem, 3.5vw, 2.25rem)",
          fontWeight: 800,
          marginTop: "0.5rem",
        }}>
          Our Services
        </h2>
      </div>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "1.25rem",
      }}>
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}
