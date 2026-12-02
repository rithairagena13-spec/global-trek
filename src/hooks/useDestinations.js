
import { useQuery } from "@tanstack/react-query";
import { fetchDestinations } from "../api/destinations";

export default function useDestinations() {
  return useQuery({
    queryKey: ["destinations"],
    queryFn: fetchDestinations,
    staleTime: 1000 * 60 * 5,
    retry: 2,
  });
}
