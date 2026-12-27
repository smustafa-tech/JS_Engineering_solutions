import vmcImage from "../../assets/v-1588-1000x1000-pwitmwxj.webp";
import millingImage from "../../assets/horizontal milling machine-ayf7le4b.jpg";
import latheImage from "../../assets/lathe machine-chdbuszo.jpg";
import pacmillImage from "../../assets/pacmillingmachine-cjhxfzjm.jpg";
import edmImage from "../../assets/edm(sparkonix)-dhkpmdms.jpg";

export const equipment = [
  {
    name: "Vertical Machining Centers",
    image: vmcImage,
    description: "Vertical machining capability for tooling and component work.",
    details: ["TAL VMC-1 · Qty 2 · 800 × 500 × 500", "Macpower VMC-2 · Qty 1 · 1500 × 840 × 800"],
  },
  {
    name: "Horizontal Milling Machine",
    image: millingImage,
    description: "Horizontal milling for tool-room machining operations.",
    details: ["Make: France · Qty 1 · 700 × 300 × 300"],
  },
  {
    name: "Lathe Machine",
    image: latheImage,
    description: "Turning capability for tooling and workshop requirements.",
    details: ["Make: Parmar · Qty 2 · 7 feet"],
  },
  {
    name: "M1TR / Pacmill Machine",
    image: pacmillImage,
    description: "Milling support for production tooling and shop work.",
    details: ["Make: Pacmill · Qty 2 · 950 × 500 × 500"],
  },
  {
    name: "EDM Machine",
    image: edmImage,
    description: "Electrical discharge machining for die and tooling details.",
    details: ["Make: Sparkonix · Qty 1 · 600 × 300 × 300"],
  },
  {
    name: "Workshop Support Equipment",
    description: "Auxiliary equipment supporting tool-room and manufacturing operations.",
    details: ["Compressor · Ingersoll · 7 HP", "Crane (AUTO) · Qty 2 · 3 Ton", "Magnetic drill · Qty 1 · Ø 30 mm", "Welding machine · Copper · Qty 1", "Surface grinding · TOS · Qty 1 · 600 × 300 × 300"],
  },
];

export const engineeringSoftware = ["CAD/CAM design workflows", "CNC programming"];
