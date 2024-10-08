import { get_all_stocks } from "@/services/api/stock-api";
import { useQuery } from "@tanstack/react-query";


export function useGetAllStocksQuery() {
    return useQuery({
        queryKey: ["get_all_stocks"],
        queryFn: () => get_all_stocks()
    })
}