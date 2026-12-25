import { useEffect } from "react";

import { profile } from "@/data/profile";

export function useDocumentTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page}, ${profile.name}` : `${profile.name}, product designer`;
  }, [page]);
}
