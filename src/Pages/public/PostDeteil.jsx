import { Link, useParams } from "react-router-dom";
import { ArrowLeft, User, Calendar } from "lucide-react";
import PostCard from "../../Components/PostCard";
import { getPosts, images, formatDate } from "../../Data/posts";

const article = `The landscape of web development is constantly evolving, and 2024 promises to bring exciting new changes that will shape how we build and interact with web applications.
## Modern Frameworks and Tools
The rise of modern frameworks like React, Vue, and Svelte has revolutionized how developers approach building user interfaces. These tools provide powerful abstractions that make it easier to create complex, interactive applications while maintaining clean and maintainable code.
## Performance and User Experience
Web performance has become more critical than ever. Users expect lightning-fast load times and smooth interactions. Modern web development focuses heavily on optimizing performance through techniques like code splitting, lazy loading, and efficient caching strategies.
## The Rise of AI Integration
Artificial intelligence is becoming increasingly integrated into web applications, from chatbots and recommendation systems to advanced analytics and personalization features. This trend is only expected to grow as AI technologies become more accessible.
## Web3 and Decentralization
The concept of Web3 and decentralized applications is gaining traction. Blockchain technology is being explored for various use cases beyond cryptocurrency, including identity management, content distribution, and more.
## Conclusion
The future of web development is bright and full of possibilities. By staying up-to-date with the latest technologies and best practices, developers can create amazing experiences that push the boundaries of what’s possible on the web.`;

export default function PostDeteil() {
  const { id } = useParams();
  const posts = getPosts();
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return <p className="container list">Post not found.</p>;
  const text = post.content || (post.id === 1 ? article : post.excerpt);
  return (
    <>
      <div className="container"><Link to="/posts" className="back"><ArrowLeft size={16} />Back to Posts</Link></div>
      <article>
        <span className="badge">{post.category}</span>
        <h1>{post.title}</h1>
        <div className="meta"><span><User size={16} />John Doe</span><span><Calendar size={16} />{formatDate(post.date)}</span></div>
        <img src={post.image || images[post.category]} alt="" />
        {text.split("\n").map((line, i) => line.startsWith("## ") ? <h2 key={i}>{line.slice(3)}</h2> : <p key={i}>{line}</p>)}
      </article>
      <section className="related"><div>
        <h2>Related Posts</h2>
        <div className="grid two">{posts.filter((p) => p.id !== post.id).slice(0, 2).map((p) => <PostCard key={p.id} post={p} />)}</div>
      </div></section>
    </>
  );
}