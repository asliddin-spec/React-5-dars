import PostsTable from "../../Components/PostsTable";
import { usePosts } from "../../Data/posts";

export default function AdminPosts() {
  const [posts, remove] = usePosts();
  return <div className="page"><h1>Posts</h1><PostsTable posts={posts} onDelete={remove} /></div>;
}