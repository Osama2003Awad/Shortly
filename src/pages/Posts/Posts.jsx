import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 5;

  useEffect(() => {
    api
      .get("/posts")
      .then((res) => setPosts(res.data))
      .catch(() => {});
  }, []);

  const totalPages = Math.ceil(posts.length / postsPerPage);

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 mt-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Posts
      </h1>

      {currentPosts.map((post) => (
        <div
          key={post.id}
          className=" bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700
            shadow p-6 rounded mb-4">
          <h2 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">
            {post.title}
          </h2>
          <p className="text-gray-600 dark:text-slate-300">
            {post.body}
          </p>
        </div>
      ))}

      <div className="flex gap-2 items-center mt-6">
        <button onClick={handlePrev} disabled={currentPage === 1}
          className=" px-3 py-1 border rounded bg-white dark:bg-slate-800
            border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200
            disabled:opacity-50 ">
          Prev
        </button>

        {currentPage > 2 && <span className="dark:text-slate-300">...</span>}

        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter(
            (page) =>
              page === currentPage ||
              page === currentPage - 1 ||
              page === currentPage + 1
          )
          .map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`
                px-3 py-1 border rounded
                ${
                  page === currentPage
                    ? "font-bold bg-cyan-500 text-white border-cyan-500"
                    : "bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 border-gray-300 dark:border-slate-700"
                } `} >
              {page}
            </button>
          ))}

        {currentPage < totalPages - 1 && (
          <span className="dark:text-slate-300">...</span>
        )}

        <button onClick={handleNext} disabled={currentPage === totalPages}
          className=" px-3 py-1 border rounded bg-white dark:bg-slate-800
            border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200
            disabled:opacity-50">
          Next
        </button>
      </div>
    </div>
  );
}
