import { FileText, Layers, TrendingUp, Users } from "lucide-react";
import StatCard from "../../Components/StatCard";
import PostsTable from "../../Components/PostsTable";
import { usePosts } from "../../Data/posts";

export default function Dashboard() {
  const [posts, remove] = usePosts();
  return (
    <div className="page">
      <h1>Dashboard</h1><p className="muted">Welcome back! Here’s an overview of your blog.</p>
      <div className="stats">
        <StatCard icon={FileText} value="24" label="Total Posts" change="+12%" color="blue" />
        <StatCard icon={Layers} value="6" label="Categories" change="+2" color="purple" />
        <StatCard icon={TrendingUp} value="12.5K" label="Total Views" change="+23%" color="green" />
        <StatCard icon={Users} value="1.2K" label="Active Users" change="+8%" color="blue" />
      </div>
      <PostsTable posts={posts.slice(0, 4)} onDelete={remove} />
    </div>
  );
}