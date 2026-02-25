import { useEffect, useMemo, useState } from "react";
import { fetchPosts, removePost, updatePost } from "../../services/postsService";

const POSTS_CACHE_KEY = "posts_cache_v3";
const OFFLINE_DELETE_QUEUE = "offline_delete_queue_v2";
const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_RETRIES = 3;
const LOCAL_POST_EDITS_KEY = "local_post_edits_v1";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncDone, setSyncDone] = useState(0);
  const [syncTotal, setSyncTotal] = useState(0);
  const [confirmPostId, setConfirmPostId] = useState(null);
  const [queueVersion, setQueueVersion] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", body: "" });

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


  const readLocalEdits = () => {
    try {
      return JSON.parse(localStorage.getItem(LOCAL_POST_EDITS_KEY)) || {};
    } catch {
      return {};
    }
  };

  const writeLocalEdits = (editsObj) => {
    localStorage.setItem(LOCAL_POST_EDITS_KEY, JSON.stringify(editsObj));
  };

  const applyLocalEdits = (data) => {
    const edits = readLocalEdits();
    if (!edits || typeof edits !== "object") return data;

    return data.map((p) => {
      const patch = edits[p.id];
      if (!patch) return p;
      return { ...p, ...patch };
    });
  };

  const revalidatePosts = async () => {
    const data = await fetchPosts();
    const merged = applyLocalEdits(data);
    setPosts(merged);
    writeCache(merged);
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
    setQueueVersion((v) => v + 1);
  };

  const queueMeta = useMemo(() => {
    const q = getQueue();
    const pending = q.filter((x) => x.status === "pending").length;
    const failed = q.filter((x) => x.status === "failed").length;
    const total = q.length;
    return { pending, failed, total };
  }, [queueVersion]);

  useEffect(() => {
    const cached = readCache();

    
    if (cached?.data?.length) setPosts(applyLocalEdits(cached.data));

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
    setConfirmPostId(postId);
  };

  const deletePostOnline = async (postId) => {
    try {
      await removePost(postId);

      const updated = posts.filter((p) => p.id !== postId);
      setPosts(updated);
      writeCache(updated);

      
      const edits = readLocalEdits();
      if (edits?.[postId]) {
        const { [postId]: _, ...rest } = edits;
        writeLocalEdits(rest);
      }

      const q = getQueue().filter((x) => x.id !== postId);
      saveQueue(q);
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const confirmDelete = () => {
    if (!confirmPostId) return;

    if (!navigator.onLine) {
      const q = getQueue();
      const exists = q.some((x) => x.id === confirmPostId);

      if (!exists) {
        q.push({
          id: confirmPostId,
          status: "pending",
          retries: 0,
          lastError: "",
          createdAt: Date.now(),
        });
        saveQueue(q);
      }

      setConfirmPostId(null);
      return;
    }

    deletePostOnline(confirmPostId);
    setConfirmPostId(null);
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
        setSyncDone((p) => p + 1);
        continue;
      }
      try {
        await removePost(item.id);
        updatedPosts = updatedPosts.filter((p) => p.id !== item.id);




        const edits = readLocalEdits();
        if (edits?.[item.id]) {
          const { [item.id]: _, ...rest } = edits;
          writeLocalEdits(rest);
        }
      } catch (err) {
        const status = err?.response?.status;

        if (status === 404) {
          updatedPosts = updatedPosts.filter((p) => p.id !== item.id);

          const edits = readLocalEdits();
          if (edits?.[item.id]) {
            const { [item.id]: _, ...rest } = edits;
            writeLocalEdits(rest);
          }
        } else {
          newQueue.push({
            ...item,
            status: "failed",
            retries: (item.retries ?? 0) + 1,
            lastError: "Sync failed",
          });
        }
      } finally {
        setSyncDone((p) => p + 1);
      }
    }

    setPosts(updatedPosts);
    writeCache(updatedPosts);
    saveQueue(newQueue);
    setIsSyncing(false);

    try {
      await revalidatePosts();
    } catch {}
  };






  const startEdit = (post) => {
    setEditingId(post.id);
    setEditForm({ title: post.title ?? "", body: post.body ?? "" });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ title: "", body: "" });
  };

  const saveEdit = async (postId) => {
    const payload = {
      title: editForm.title,
      body: editForm.body,
    };

   
    const updatedLocal = posts.map((p) =>
      p.id === postId ? { ...p, ...payload } : p
    );
    setPosts(updatedLocal);
    writeCache(updatedLocal);


    const edits = readLocalEdits();
    const prev = edits[postId] || {};
    const nextEdits = { ...edits, [postId]: { ...prev, ...payload } };
    writeLocalEdits(nextEdits);


    if (navigator.onLine) {
      try {
        const serverUpdated = await updatePost(postId, payload);

       

        const merged = updatedLocal.map((p) =>
          p.id === postId ? { ...p, ...serverUpdated, ...payload } : p
        );
        setPosts(merged);
        writeCache(merged);
      } catch (err) {
        console.error("Update failed", err);
      }
    }

    setEditingId(null);
    setEditForm({ title: "", body: "" });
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

        <div className="flex items-center gap-3">
          <span
            className={`text-sm font-medium ${
              isOnline ? "text-green-500" : "text-yellow-500"
            }`}>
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

      {currentPosts.map((post) => {
        const isEditing = editingId === post.id;

        return (
          <div
            key={post.id}
            className="bg-white dark:bg-slate-800 border border-gray-200
          dark:border-slate-700 shadow p-6 rounded mb-4 flex justify-between gap-4">
            <div className="flex-1">






              {isEditing ? (
                <>
                  <input value={editForm.title}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, title: e.target.value }))
                    }
                    className="w-full mb-2 px-3 py-2 rounded border border-gray-300 bg-white text-gray-900
                    dark:bg-slate-700 dark:text-slate-100 dark:border-slate-600"
                    placeholder="Title"/>
                  <textarea value={editForm.body}
                    onChange={(e) =>
                      setEditForm((p) => ({ ...p, body: e.target.value }))
                    }
                    className="w-full min-h-[90px] px-3 py-2 rounded border border-gray-300 bg-white text-gray-900
                    dark:bg-slate-700 dark:text-slate-100 dark:border-slate-600"
                    placeholder="Body"/>
                </>
              ) : (
                <>
                  <h2 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 dark:text-slate-300">
                    {post.body}
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-col gap-2">
              {isEditing ? (
                <>
                  <button
                    onClick={() => saveEdit(post.id)}
                    className="h-fit px-3 py-1 text-sm rounded bg-cyan-500 text-white hover:bg-cyan-600">
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="h-fit px-3 py-1 text-sm rounded border border-gray-300 bg-white text-gray-700 
                    dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600">
                    Cancel
                  </button>
                </>
              ) : (
                <>


                  <button
                    onClick={() => startEdit(post)}
                    className="h-fit px-3 py-1 text-sm rounded bg-blue-700 text-white hover:bg-blue-800
                    dark:bg-slate-600 dark:hover:bg-slate-500">
                    Edit
                  </button>

                  <button onClick={() => handleDelete(post.id)}
                    className="h-fit px-3 py-1 text-sm rounded bg-red-500 text-white hover:bg-red-600">
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        );
      })}

      <div className="flex flex-wrap gap-2 items-center justify-center mt-8">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1 || totalPages === 0}
          className="px-3 py-1 rounded border text-sm bg-white text-gray-700 border-gray-300
          dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 disabled:opacity-40">
          Prev
        </button>

        {startPage > 1 && <span className="px-1">...</span>}

        {Array.from(
          { length: endPage - startPage + 1 },
          (_, i) => startPage + i
        ).map((page) => (
          <button
            key={page}
            onClick={() => goToPage(page)}
            className={
              "px-3 py-1 rounded border text-sm " +
              (page === currentPage
                ? "bg-cyan-500 text-white border-cyan-500 font-bold"
                : "bg-white text-gray-700 border-gray-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700")
            }>
            {page}
          </button>
        ))}

        {endPage < totalPages && <span className="px-1">...</span>}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="px-3 py-1 rounded border text-sm bg-white text-gray-700 border-gray-300
          dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 disabled:opacity-40">
          Next
        </button>
      </div>

      {confirmPostId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 w-[90%] max-w-sm">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Confirm
            </h3>

            <p className="text-gray-600 dark:text-slate-300 mb-6">
              Are you sure you want to delete this post?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmPostId(null)}
                className="px-4 py-2 text-sm rounded border border-gray-300 bg-white text-gray-700 
                dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600">
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm rounded bg-red-500 text-white hover:bg-red-600">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}