import { Link, useParams } from "react-router-dom";
import { ArrowLeft, User, Calendar } from "lucide-react";
import PostCard from "../../Components/PostCard";
import { useFetch } from "../../Data/api";
import { images, formatDate } from "../../Data/posts";

export default function PostDeteil() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(`/posts/${id}`);
  if (loading) return <p className="container list muted">Loading...</p>;
  if (error || !data?.post) return <p className="container list">{error || "Post not found."}</p>;
  const { post, related = [] } = data;
  return (
    <>
      <div className="container"><Link to="/posts" className="back"><ArrowLeft size={16} />Back to Posts</Link></div>
      <article>
        <span className="badge">{post.category}</span>
        <h1>{post.title}</h1>
        <div className="meta"><span><User size={16} />{post.author}</span><span><Calendar size={16} />{formatDate(post.createdAt)}</span></div>
        <img src={post.image || images[post.category]} alt="" />
        {post.content.split("\n").map((line, i) => line.startsWith("## ") ? <h2 key={i}>{line.slice(3)}</h2> : <p key={i}>{line}</p>)}
      </article>
      <section className="related"><div>
        <h2>Related Posts</h2>
        <div className="grid two">{related.filter((p) => p.id !== post.id).slice(0, 2).map((p) => <PostCard key={p.id} post={p} />)}</div>
      </div></section>
    </>
  );
}