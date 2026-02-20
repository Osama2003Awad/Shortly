import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 3;

  useEffect(() => {
    api.get("/users").then((res) => setUsers(res.data));
  }, []);

  const totalPages = Math.ceil(users.length / usersPerPage);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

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
    <div className="max-w-5xl mx-auto px-6 mt-10 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Users
      </h1>

      {currentUsers.map((user) => (
        <div
          key={user.id}
          className=" bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700
            shadow rounded p-6 ">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {user.name}
          </h2>
          <p className="text-gray-600 dark:text-slate-300">
            {user.email}
          </p>
          <p className="text-gray-600 dark:text-slate-300">
            {user.phone}
          </p>
        </div>
      ))}

      <div className="flex gap-2 items-center mt-4">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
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
                }
              `} >
              {page}
            </button>
          ))}

        {currentPage < totalPages - 1 && (
          <span className="dark:text-slate-300">...</span>
        )}

        <button onClick={handleNext}
          disabled={currentPage === totalPages}
          className=" px-3 py-1 border rounded  bg-white dark:bg-slate-800
            border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200
            disabled:opacity-50" >
          Next
        </button>
      </div>
    </div>
  );
}
