import { useEffect } from "react";
import { SITE_NAME } from "../data/site";

const DEFAULT_TITLE = `${SITE_NAME} by Artios`;

export const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  }, [title]);
};
