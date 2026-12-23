import tech from "../assets/tech.jpg";
import productivity from "../assets/productivity.jpg";
import design from "../assets/design.jpg";

export const images = { Technology: tech, Productivity: productivity, Design: design };
export const categories = Object.keys(images);
export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "";