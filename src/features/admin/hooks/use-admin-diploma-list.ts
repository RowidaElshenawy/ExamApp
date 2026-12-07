import { IDiploma } from "@/features/diploma/types/diploma";
import { ApiResponce, IPaginatedResponse } from "@/shared/types/api";
import { useQuery } from "@tanstack/react-query";
import { UseAdminDiplomaListProps } from "../types/use-admin-diploma-list";



export function useAdminDiplomaList(params: UseAdminDiplomaListProps) {
  return useQuery({
    queryKey: ["admin-diplomas", params],

    queryFn: async () => {
      const url = new URL("/api/diploma", window.location.origin);

      url.searchParams.set("page", String(params.page));
      url.searchParams.set("limit", String(params.limit));

      if (params.search) {
        url.searchParams.set("search", params.search);
      }

     if (params.immutable && params.immutable !== "null") {
      url.searchParams.set("immutable", params.immutable);
    }

    if (params.sortBy) {
      url.searchParams.set("sortBy", params.sortBy);
    }

    if (params.sortOrder) {
      url.searchParams.set("sortOrder", params.sortOrder);
    }
      const response = await fetch(url);

      const data: ApiResponce<IPaginatedResponse<IDiploma>> =
        await response.json();

      if (!data.status) {
        throw new Error(data.message);
      }

      return data;
    },
  });
}