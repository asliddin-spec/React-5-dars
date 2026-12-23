import { Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import AuthLayout from "./layouts/AuthLayout";
import AdminLayout from "./layouts/AdminLayout";
import Home from "./Pages/public/Home";
import Post from "./Pages/public/Post";
import PostDeteil from "./Pages/public/PostDeteil";
import Login from "./Pages/auth/login";
import Dashboard from "./Pages/admin/Dashboard";
import CreatePost from "./Pages/admin/CreatePost";
import AdminPosts from "./Pages/admin/AdminPosts";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Post />} />
        <Route path="/posts/:id" element={<PostDeteil />} />
      </Route>
      <Route element={<AuthLayout />}><Route path="/login" element={<Login />} /></Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="posts" element={<AdminPosts />} />
        <Route path="create" element={<CreatePost />} />
      </Route>
    </Routes>
  );
}