import api from "./api";

const USERS_KEY = "users";
const usersCache = new Map();
const TTL = 3 *  60 * 1000; 

export const getUsers = async () => {
  const cached = usersCache.get(USERS_KEY);

  
  if (cached) {
    const isExpired = Date.now() - cached.timestamp > TTL;

    if (!isExpired) {
      return {
        data: cached.data,
        fromCache: true,
        stale: false,
      };
    }
  }

  
  const res = await api.get("/users");

  usersCache.set(USERS_KEY, {
    data: res.data,
    timestamp: Date.now(),
  });

  return {
    data: res.data,
    fromCache: false,
    stale: false,
  };
};

export const clearUsersCache = () => {
  usersCache.delete(USERS_KEY);
};