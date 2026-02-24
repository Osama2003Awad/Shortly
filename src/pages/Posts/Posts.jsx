import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
const POSTS_CACHE_KEY = "posts_cache_v3";
const OFFLINE_DELETE_QUEUE = "offline_delete_queue_v2"; 
const CACHE_TTL_MS = 2 * 60 * 1000; 
const MAX_RETRIES = 3;

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncDone, setSyncDone] = useState(0);
  const [syncTotal, setSyncTotal] = useState(0);

  const postsPerPage = 5;

  const readCache = () => {
    try {
      const raw = localStorage.getItem(POSTS_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.data)) return null;
      return parsed;
    } catch {
      return null;
    }
  };

  const writeCache = (data) => {
    localStorage.setItem(
      POSTS_CACHE_KEY,
      JSON.stringify({ data, savedAt: Date.now() })
    );
  };

  const isCacheStale = (cacheObj) => {
    if (!cacheObj?.savedAt) return true;
    return Date.now() - cacheObj.savedAt > CACHE_TTL_MS;
  };

  const revalidatePosts = async () => {
    const res = await api.get("/posts");
    setPosts(res.data);
    writeCache(res.data);
  };

  const getQueue = () => {
    try {
      return JSON.parse(localStorage.getItem(OFFLINE_DELETE_QUEUE)) || [];
    } catch {
      return [];
    }
  };

  const saveQueue = (queue) => {
    localStorage.setItem(OFFLINE_DELETE_QUEUE, JSON.stringify(queue));
  };

  const queueMeta = useMemo(() => {
    const q = getQueue();
    const pending = q.filter((x) => x.status === "pending").length;
    const failed = q.filter((x) => x.status === "failed").length;
    const total = q.length;
    return { pending, failed, total };

  }, [isOnline, isSyncing, posts]);

  useEffect(() => {
    const cached = readCache();
    if (cached?.data?.length) setPosts(cached.data);

    if (navigator.onLine) {
      if (!cached || isCacheStale(cached)) {
        revalidatePosts().catch(() => {});
      }
    }

  }, []);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  useEffect(() => {
    if (!isOnline) return;

    const q = getQueue();
    if (!q.length) return;

    if (!isSyncing) {
      syncQueue();
    }

  }, [isOnline]);

  const handleDelete = (postId) => {
    const confirmed = window.confirm("Are you sure you want to delete this post?");
    if (!confirmed) return;

    if (!navigator.onLine) {
      const q = getQueue();
      const exists = q.some((x) => x.id === postId);
      if (!exists) {
        q.push({
          id: postId,
          status: "pending",
          retries: 0,
          lastError: "",
          createdAt: Date.now(),
        });
        saveQueue(q);
      }
      return;
    }

    deletePostOnline(postId);
  };

  const deletePostOnline = async (postId) => {
    try {
      await api.delete(`/posts/${postId}`);

      const updated = posts.filter((p) => p.id !== postId);
      setPosts(updated);
      writeCache(updated);

      const q = getQueue().filter((x) => x.id !== postId);
      saveQueue(q);
    } catch (err) {
      console.error("Delete failed", err);
      
    }
  };

  const syncQueue = async () => {
    if (!navigator.onLine) return;

    const q = getQueue();
    if (!q.length) return;

    setIsSyncing(true);
    setSyncDone(0);
    setSyncTotal(q.length);

    let updatedPosts = [...posts];
    const newQueue = [];

    for (let i = 0; i < q.length; i++) {
      const item = q[i];

      const canTry =
        (item.status === "pending" || item.status === "failed") &&
        (item.retries ?? 0) < MAX_RETRIES;

      if (!canTry) {
        newQueue.push(item);
        setSyncDone((prev) => prev + 1);
        continue;
      }

      try {
        await api.delete(`/posts/${item.id}`);
        updatedPosts = updatedPosts.filter((p) => p.id !== item.id);
      } catch (err) {
        const status = err?.response?.status;

        if (status === 404) {
          
          updatedPosts = updatedPosts.filter((p) => p.id !== item.id);
        } else {
          newQueue.push({
            ...item,
            status: "failed",
            retries: (item.retries ?? 0) + 1,
            lastError: "Sync failed",
          });
        }
      } finally {
        setSyncDone((prev) => prev + 1);
      }
    }

    setPosts(updatedPosts);
    writeCache(updatedPosts);
    saveQueue(newQueue);
    setIsSyncing(false);
    try {
      await revalidatePosts();
    } catch {
      
    }
  };

  const totalPages = Math.ceil(posts.length / postsPerPage);

  useEffect(() => {
    if (totalPages === 0) return;
    if (currentPage > totalPages) setCurrentPage(totalPages);
    if (currentPage < 1) setCurrentPage(1);
  }, [totalPages, currentPage]);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const pageWindow = 2;
  const startPage = Math.max(1, currentPage - pageWindow);
  const endPage = Math.min(totalPages, currentPage + pageWindow);

  return (
    <div className="max-w-4xl mx-auto px-6 mt-10">
     
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Posts
        </h1>

        <div className="flex flex-wrap items-center gap-3">
          <span className={`text-sm font-medium ${isOnline ? "text-green-500" : "text-yellow-500"}`}>
            {isOnline ? "Online" : "Offline"}
          </span>

          <div className="text-sm text-gray-600 dark:text-slate-300">
            Pending: <span className="font-semibold">{queueMeta.total}</span>
            {isSyncing && (
              <span className="ml-2">
                • Syncing {syncDone}/{syncTotal}
              </span>
            )}
          </div>
        </div>
      </div>

      {currentPosts.map((post) => (
        <div key={post.id}
          className="bg-white dark:bg-slate-800 border border-gray-200
          dark:border-slate-700 shadow p-6 rounded mb-4 flex justify-between gap-4">
          <div>
            <h2 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">
              {post.title}
            </h2>
            <p className="text-gray-600 dark:text-slate-300">{post.body}</p>
          </div>

          <button
            onClick={() => handleDelete(post.id)}
            className="h-fit px-3 py-1 text-sm rounded bg-red-500 text-white hover:bg-red-600">
            Delete
          </button>
        </div>
      ))}
      <div className="flex flex-wrap gap-2 items-center justify-center mt-8">
        <button onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1 || totalPages === 0}
          className=" px-3 py-1 rounded border text-sm bg-white text-gray-700 border-gray-300
            dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 disabled:opacity-40">
          Prev
        </button>

        {startPage > 1 && (
          <span className="px-1 text-gray-500 dark:text-slate-400">...</span>
        )}

        {Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i).map((page) => (
          <button key={page} onClick={() => goToPage(page)}
            className={ "px-3 py-1 rounded border text-sm " +
              (page === currentPage
                ? "bg-cyan-500 text-white border-cyan-500 font-bold"
                : "bg-white text-gray-700 border-gray-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700")
            }>
            {page}
          </button>
        ))}

        {endPage < totalPages && (
          <span className="px-1 text-gray-500 dark:text-slate-400">...</span>
        )}

        <button onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className=" px-3 py-1 rounded border text-sm bg-white text-gray-700 border-gray-300
            dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 disabled:opacity-40">
          Next
        </button>
      </div>
    </div>
  );
}