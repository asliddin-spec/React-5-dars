import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Upload } from "lucide-react";
import { api } from "../../Data/api";
import { categories } from "../../Data/posts";

export default function CreatePost() {
  const navigate = useNavigate();
  const id = useSearchParams()[0].get("id");
  const [form, setForm] = useState({ title: "", content: "", category: "", image: "" });
  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  useEffect(() => {
    if (id) api(`/posts/${id}`).then(({ post }) => setForm(post)).catch((e) => alert(e.message));
  }, [id]);

  const upload = (file) => {
    if (!file) return;
    if (file.size > 1e6) return alert("Image must be under 1 MB");
    const reader = new FileReader();
    reader.onload = () => set("image", reader.result);
    reader.readAsDataURL(file);
  };

  const publish = async (e) => {
    e.preventDefault();
    const body = {
      title: form.title, content: form.content, category: form.category, status: "Published",
      excerpt: form.excerpt || form.content.slice(0, 90),
      image: form.image || "https://picsum.photos/800/500",
    };
    try {
      await api(id ? `/posts/${id}` : "/posts", { method: id ? "PUT" : "POST", body });
      navigate("/admin");
    } catch (err) { alert(err.message); }
  };

  return (
    <form className="page create" onSubmit={publish}>
      <h1>{id ? "Edit Post" : "Create New Post"}</h1><p className="muted">Fill in the details to create a new blog post</p>
      <div className="columns">
        <div className="card">
          <label>Post Title<input placeholder="Enter post title..." value={form.title} onChange={(e) => set("title", e.target.value)} required /></label>
          <label>Content<textarea placeholder="Write your post content here..." value={form.content || ""} onChange={(e) => set("content", e.target.value)} required /></label>
        </div>
        <div>
          <div className="card"><h2>Post Settings</h2>
            <label>Category<select value={form.category} onChange={(e) => set("category", e.target.value)} required>
              <option value="">Select category</option>{categories.map((c) => <option key={c}>{c}</option>)}
            </select></label>
          </div>
          <div className="card"><h2>Featured Image</h2>
            <label className="drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); upload(e.dataTransfer.files[0]); }}>
              {form.image ? <img src={form.image} alt="" /> : <><Upload />Click to upload or drag and drop<small>PNG, JPG or WEBP</small></>}
              <input type="file" accept=".png,.jpg,.jpeg,.webp" hidden onChange={(e) => upload(e.target.files[0])} />
            </label>
          </div>
          <div className="actions"><button className="btn">Publish Post</button><button type="button" className="outline" onClick={() => navigate("/admin")}>Cancel</button></div>
        </div>
      </div>
    </form>
  );
}