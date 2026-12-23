import { Link } from "react-router-dom";

export default function PostsTable({ posts, onDelete }) {
  return (
    <div className="card table">
      <h2>Recent Posts</h2><p>Manage and monitor your latest content</p>
      <div className="scroll"><table>
        <thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{posts.map((p) => (
          <tr key={p.id}>
            <td>{p.title}</td>
            <td><span className="tag">{p.category}</span></td>
            <td className="muted">{p.createdAt?.slice(0, 10)}</td>
            <td><span className={`tag ${p.status}`}>{p.status}</span></td>
            <td><Link to={`/admin/create?id=${p.id}`} className="link">Edit</Link><button className="del" onClick={() => onDelete(p.id)}>Delete</button></td>
          </tr>
        ))}</tbody>
      </table></div>
    </div>
  );
}