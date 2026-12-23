import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import { images, formatDate } from "../Data/posts";

export default function PostCard({ post }) {
  return (
    <Link to={`/posts/${post.id}`} className="card post-card">
      <div className="thumb"><img src={post.image || images[post.category]} alt="" /><span className="badge">{post.category}</span></div>
      <div className="body">
        <small><Calendar size={14} />{formatDate(post.createdAt)}</small>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="more">Read more <ArrowRight size={14} /></span>
      </div>
    </Link>
  );
}