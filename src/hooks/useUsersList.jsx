import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const getUsers = async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/users");
  return res.data;
};

export const useUsersList = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
    staleTime: 5000 * 100000, // Data kabhi stale nahi hogas
  });
};
