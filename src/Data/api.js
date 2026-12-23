import { useEffect, useState } from "react";


export const BASE = "https://blogify-oquvchi.vercel.app/api";
export const getToken = () => localStorage.getItem("token");
export const toList = (d) => (Array.isArray(d) ? d : d?.posts || d?.items || d?.data || []);

export async function api(path, { method = "GET", body } = {}) {
  const token = getToken();
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(e.message || e.error || `Xatolik: ${res.status}`);
  }
  return res.json().catch(() => null);
}

export function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, loading: true }));
    api(path)
      .then((data) => alive && setState({ data, loading: false, error: "" }))
      .catch((e) => alive && setState({ data: null, loading: false, error: e.message }));
    return () => { alive = false; };
  }, [path, tick]);
  return { ...state, reload: () => setTick((t) => t + 1) };
}

export function usePosts() {
  const { data, loading, error, reload } = useFetch("/posts");
  const remove = async (id) => {
    if (!confirm("Postni o'chirasizmi?")) return;
    try { await api(`/posts/${id}`, { method: "DELETE" }); reload(); } catch (e) { alert(e.message); }
  };
  return { posts: toList(data), loading, error, remove };
}