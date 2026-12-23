import { useState } from "react";
import { Search } from "lucide-react";
import PostCard from "../../Components/PostCard";
import { useFetch, toList } from "../../Data/api";
import { categories } from "../../Data/posts";

export default function Post() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const { data, loading, error } = useFetch("/posts?limit=100");
  const list = toList(data).filter((p) =>
    (category === "All" || p.category === category) && p.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <section className="hero">
        <h1>Explore Our Posts</h1>
        <p>Discover amazing content from talented writers across various topics</p>
        <label><Search size={18} /><input placeholder="Search posts..." value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      </section>
      <section className="container list">
        <div className="tabs">{["All", ...categories].map((c) => (
          <button key={c} className={c === category ? "on" : ""} onClick={() => setCategory(c)}>{c}</button>
        ))}</div>
        {loading && <p className="muted">Loading...</p>}
        {error && <p style={{ color: "#ef4444" }}>{error}</p>}
        <div className="grid">{list.map((p) => <PostCard key={p.id} post={p} />)}</div>
        {!loading && !error && !list.length && <p className="muted">No posts found.</p>}
      </section>
    </>
  );
}