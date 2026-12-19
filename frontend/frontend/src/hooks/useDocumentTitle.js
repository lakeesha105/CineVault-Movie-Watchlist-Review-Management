import { useEffect } from "react";

export default function useDocumentTitle(title) {
  useEffect(() => { document.title = title ? `${title} — CineVault` : "CineVault — Personal Cinema Archive"; }, [title]);
}
