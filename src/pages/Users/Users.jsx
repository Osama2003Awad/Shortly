import { useEffect, useState, useMemo } from "react";
import { getUsers } from "../../services/usersService";
import Loader from "../../components/common/Loader";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cacheStatus, setCacheStatus] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });
  const [searchText, setSearchText] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("all");
  const [selectedCity, setSelectedCity] = useState("all");
  const usersPerPage = 4;

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getUsers();
        setUsers(res.data);
        setCacheStatus(res.fromCache ? "Cache hit" : "Fresh data");
      } catch {
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesText =
        user.name.toLowerCase().includes(searchText.toLowerCase()) ||
        user.email.toLowerCase().includes(searchText.toLowerCase());

      const matchesCompany =
        selectedCompany === "all" ||
        user.company?.name === selectedCompany;

      const matchesCity =
        selectedCity === "all" ||
        user.address?.city === selectedCity;

      return matchesText && matchesCompany && matchesCity;
    });
  }, [users, searchText, selectedCompany, selectedCity]);

  const sortedUsers = useMemo(() => {
    if (!sortConfig.key) return filteredUsers;
    return [...filteredUsers].sort((a, b) => {
      const aValue = String(a[sortConfig.key] ?? "").toLowerCase();
      const bValue = String(b[sortConfig.key] ?? "").toLowerCase();
      if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredUsers, sortConfig]);

  const totalPages = Math.ceil(sortedUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = sortedUsers.slice(indexOfFirstUser, indexOfLastUser);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  const handleSort = (key) => {
    setCurrentPage(1);
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const getArrow = (key) => {
    if (sortConfig.key !== key) return "";
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  const companyOptions = useMemo(
    () => [...new Set(users.map((u) => u.company?.name))].filter(Boolean),
    [users]
  );

  const cityOptions = useMemo(
    () => [...new Set(users.map((u) => u.address?.city))].filter(Boolean),
    [users]
  );

  return (
    <div className="max-w-6xl mx-auto px-6 mt-10 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Users
      </h1>

      {cacheStatus && (
        <p className="text-xs text-gray-500 dark:text-slate-400">
          {cacheStatus}
        </p>
      )}

      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by name or email"
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            setCurrentPage(1);
          }}
          className="px-4 py-2 border rounded-lg bg-white dark:bg-slate-800
            border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200
            placeholder-gray-400 dark:placeholder-slate-400"/>

        <select
          value={selectedCompany}
          onChange={(e) => {
            setSelectedCompany(e.target.value);
            setCurrentPage(1);
          }}
          className="px-4 py-2 border rounded-lg bg-white dark:bg-slate-800
            border-gray-300 dark:border-slate-700
            text-gray-700 dark:text-slate-200">
          <option value="all">All Companies</option>
          {companyOptions.map((company) => (
            <option key={company} value={company}>
              {company}
            </option>
          ))}
        </select>

        <select
          value={selectedCity}
          onChange={(e) => {
            setSelectedCity(e.target.value);
            setCurrentPage(1);
          }}
          className="px-4 py-2 border rounded-lg bg-white dark:bg-slate-800
            border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-200">
          <option value="all">All Cities</option>
          {cityOptions.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {loading && <Loader />}

      {!loading && error && <p className="text-red-600">{error}</p>}

      {!loading && !error && currentUsers.length === 0 && (
        <p className="text-gray-600 dark:text-slate-300">
          No users found
        </p>
      )}

      {!loading && !error && currentUsers.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-gray-300 dark:border-slate-700
            bg-white dark:bg-slate-900 custom-scrollbar">
          <table className="min-w-full text-sm md:text-base border-collapse">
            <thead className="bg-gray-100 dark:bg-slate-800">
              <tr>
                <th onClick={() => handleSort("name")}
                  className="px-6 py-4 text-left font-semibold cursor-pointer
                    border-r border-gray-300 dark:border-slate-700
                    text-gray-800 dark:text-slate-200">
                  Name {getArrow("name")}
                </th>
                <th onClick={() => handleSort("email")}
                  className="px-6 py-4 text-left font-semibold cursor-pointer
                    border-r border-gray-300 dark:border-slate-700
                    text-gray-800 dark:text-slate-200">
                  Email {getArrow("email")}
                </th>
                <th className="px-6 py-4 text-left font-semibold
                    border-r border-gray-300 dark:border-slate-700
                    text-gray-800 dark:text-slate-200">
                  Phone
                </th>
                <th className="px-6 py-4 text-left font-semibold
                    border-r border-gray-300 dark:border-slate-700
                    text-gray-800 dark:text-slate-200">
                  Company
                </th>
                <th className="px-6 py-4 text-left font-semibold
                    text-gray-800 dark:text-slate-200">
                  City
                </th>
              </tr>
            </thead>

            <tbody className="bg-white dark:bg-slate-900">
              {currentUsers.map((user) => (
                <tr key={user.id}
                  className="border-t border-gray-300 dark:border-slate-700
                    hover:bg-gray-50 dark:hover:bg-slate-800 transition">
                  <td className="px-6 py-4 border-r border-gray-300 dark:border-slate-700
                    font-medium text-gray-900 dark:text-white">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 border-r border-gray-300 dark:border-slate-700
                    text-gray-600 dark:text-slate-300">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 border-r border-gray-300 dark:border-slate-700
                    text-gray-600 dark:text-slate-300">
                    {user.phone}
                  </td>
                  <td className="px-6 py-4 border-r border-gray-300 dark:border-slate-700
                    text-gray-600 dark:text-slate-300">
                    {user.company?.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-slate-300">
                    {user.address?.city}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !error && totalPages > 1 && (
        <div className="flex items-center justify-between pt-4">
          <button onClick={handlePrev} disabled={currentPage === 1}
            className="px-5 py-2 rounded-lg border bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-700
              text-gray-700 dark:text-slate-200 disabled:opacity-50">
            Prev
          </button>

          <span className="text-gray-700 dark:text-slate-300 font-medium">
            Page {currentPage} of {totalPages}
          </span>

          <button onClick={handleNext} disabled={currentPage === totalPages}
            className="px-5 py-2 rounded-lg border bg-white dark:bg-slate-800 border-gray-300 dark:border-slate-700
              text-gray-700 dark:text-slate-200 disabled:opacity-50">
            Next
          </button>
        </div>
      )}
    </div>
  );
}