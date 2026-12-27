const assetFiles = import.meta.glob("../../assets/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const excludedEquipment = /(?:milling machine|lathe machine|edm\(sparkonix\)|pacmillingmachine)/i;
const excludedBuildArtifacts = /^index-/i;

const cleanName = (path) => path
  .split("/")
  .pop()
  .replace(/\.[^.]+$/, "")
  .replace(/-[a-z0-9_-]{6,}$/i, "");

const productBase = (name) => name.replace(/[_ -](?:view|3d|type)?[_ -]?\d+$/i, "").trim();
const displayName = (name) => name
  .replace(/^1\.05lit_cylinder_head.*$/i, "1.05 Casting")
  .replace(/275_cylinder_head/i, "275 Cylinder Head")
  .replace(/cylinder_head/i, "Cylinder Head")
  .replace(/alloy_wheel_4w_gdc/i, "Alloy Wheel 4W GDC")
  .replace(/alloy_wheel_gdc/i, "Alloy Wheel GDC")
  .replace(/[_-]+/g, " ")
  .replace(/\b\w/g, (letter) => letter.toUpperCase())
  .replace(/\s+/g, " ")
  .trim();

const categoryFor = (name) => {
  const normalized = name.toLowerCase();
  if (/^1\.05lit_cylinder_head/.test(normalized)) return "Casting";
  if (/cylinder|head_lamp/.test(normalized)) return "Cylinder Products";
  if (/connection/.test(normalized)) return "Connection Dies";
  if (/base_box/.test(normalized)) return "Base Box";
  if (/casting|cst_|tank|housing|bearing|radiator|conductor|crank|ring|tube|wheel/.test(normalized)) return "Casting";
  if (/die|mould|mold|manifold|holder|blade|fixture|cam_carrier|dicore|swing_arm/.test(normalized)) return "Dies & Tooling";
  return "Other Tooling Products";
};

const grouped = new Map();
Object.entries(assetFiles)
  .filter(([path]) => {
    const name = cleanName(path);
    const unwanted = /^(?:download\s*\(4\)|costing1)$/i.test(name.trim());
    return !excludedEquipment.test(path) && !excludedBuildArtifacts.test(name) && !unwanted;
  })
  .forEach(([path, image]) => {
    const fileName = cleanName(path);
    const normalizedFileName = fileName.toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
    const connectionDieImage = /^connection(?:\s+die)?\b/.test(normalizedFileName)
      || /^casting\s+connectin\b/.test(normalizedFileName);
    const base = connectionDieImage ? "Connection Die" : productBase(fileName);
    const key = base.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const category = categoryFor(base);
    if (!grouped.has(key)) {
      grouped.set(key, {
        id: key,
        name: displayName(base),
        category,
        images: [],
      });
    }
    grouped.get(key).images.push({ src: image, label: displayName(fileName) });
  });

export const productCategories = [
  "Cylinder Products",
  "Connection Dies",
  "Casting",
  "Base Box",
  "Dies & Tooling",
  "Other Tooling Products",
];

export const products = [...grouped.values()]
  .map((product) => ({
    ...product,
    images: product.images.sort((a, b) => a.label.localeCompare(b.label, undefined, { numeric: true })),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));
