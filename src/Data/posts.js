import { useState } from "react";
import tech from "../assets/tech.jpg";
import productivity from "../assets/productivity.jpg";
import design from "../assets/design.jpg";

export const images = { Technology: tech, Productivity: productivity, Design: design };
export const categories = Object.keys(images);

const p = (id, category, date, title, excerpt, status = "Published") => ({ id, category, date, title, excerpt, status });

const initial = [
  p(1, "Technology", "2025-11-20", "The Future of Web Development", "Exploring the latest trends and technologies shaping the future of web development in 2024."),
  p(2, "Productivity", "2025-11-18", "Mastering Productivity", "Proven strategies and tools to boost your productivity and achieve your goals faster."),
  p(3, "Design", "2025-11-15", "Design Principles That Matter", "Essential design principles every creator should know to build stunning user experiences.", "Draft"),
  p(4, "Technology", "2025-11-12", "Building Scalable Applications", "Learn how to architect and build applications that can scale to millions of users."),
  p(5, "Productivity", "2025-11-10", "The Art of Remote Work", "Tips and best practices for thriving in a remote work environment."),
  p(6, "Design", "2025-11-08", "Color Theory in Digital Design", "Understanding how color affects user perception and behavior in digital products."),
];

export const formatDate = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export function getPosts() {
  return JSON.parse(localStorage.getItem("posts")) || initial;
}
export function savePosts(posts) {
  localStorage.setItem("posts", JSON.stringify(posts));
}
export function usePosts() {
  const [posts, setPosts] = useState(getPosts);
  const remove = (id) => {
    const next = posts.filter((x) => x.id !== id);
    savePosts(next);
    setPosts(next);
  };
  return [posts, remove];
}