import { FileText, Layers, TrendingUp, Users } from "lucide-react";
import StatCard from "../../Components/StatCard";
import PostsTable from "../../Components/PostsTable";
import { usePosts, useFetch } from "../../Data/api";

const pick = (o, ...keys) => { for (const k of keys) if (o?.[k] != null && typeof o[k] !== "object") return o[k]; };
const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1) + "K" : n);

export default function Dashboard() {
  const { posts, remove } = usePosts();
  const { data: s } = useFetch("/stats");
  const views = posts.reduce((sum, p) => sum + (p.views || 0), 0);
  const cats = new Set(posts.map((p) => p.category)).size;
  const val = (fromApi, fallback) => fmt(fromApi ?? fallback);
  return (
    <div className="page">
      <h1>Dashboard</h1><p className="muted">Welcome back! Here’s an overview of your blog.</p>
      <div className="stats">
        <StatCard icon={FileText} value={val(pick(s, "totalPosts", "posts", "total"), posts.length)} label="Total Posts" color="blue" />
        <StatCard icon={Layers} value={val(pick(s, "categories", "totalCategories", "categoriesCount"), cats)} label="Categories" color="purple" />
        <StatCard icon={TrendingUp} value={val(pick(s, "totalViews", "views"), views)} label="Total Views" color="green" />
        <StatCard icon={Users} value={val(pick(s, "activeUsers", "users", "totalUsers"), "—")} label="Active Users" color="blue" />
      </div>
      <PostsTable posts={posts.slice(0, 4)} onDelete={remove} />
    </div>
  );
}