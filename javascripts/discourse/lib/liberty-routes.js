/*
 * Discovery filters on which the custom boxes should be shown,
 * both on the homepage (/latest, /hot, /new) and on category
 * pages (/c/slug/id/l/latest, ...). Add "top", "unread", etc. if wanted.
 */
export const LIBERTY_FILTERS = ["latest", "hot", "new"];

export function currentPathname(router) {
  const url = router?.currentURL || window.location.pathname || "";
  const path = url.split("?")[0].split("#")[0];

  // Strip trailing slashes (except for the root path).
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/*
 * "/", "/latest", "/hot", "/new"
 */
export function isDiscoveryHome(pathname) {
  if (pathname === "/" || pathname === "") {
    return true;
  }

  return LIBERTY_FILTERS.includes(pathname.replace(/^\//, ""));
}

export function isCategoriesIndex(pathname) {
  return pathname === "/categories";
}

export function isCategoryPath(pathname) {
  return pathname === "/c" || pathname.startsWith("/c/");
}

/*
 * Parses category URLs like:
 *   /c/linux/5
 *   /c/linux/hardware/12
 *   /c/linux/hardware/12/l/latest
 *   /c/linux/5/none
 *   /c/linux/5/none/l/hot
 *
 * Returns { id, slugPath, filter } or null.
 */
export function parseCategoryPath(pathname) {
  if (!isCategoryPath(pathname)) {
    return null;
  }

  let parts = pathname
    .replace(/^\/c\/?/, "")
    .split("/")
    .filter(Boolean);

  // Cut off the "/l/<filter>" suffix.
  let filter = null;
  const filterIndex = parts.indexOf("l");

  if (filterIndex !== -1) {
    filter = parts[filterIndex + 1] ?? null;
    parts = parts.slice(0, filterIndex);
  }

  // The category ID is the last purely numeric segment.
  let idIndex = -1;

  for (let i = parts.length - 1; i >= 0; i--) {
    if (/^\d+$/.test(parts[i])) {
      idIndex = i;
      break;
    }
  }

  const id = idIndex >= 0 ? parts[idIndex] : null;

  const slugParts =
    idIndex >= 0
      ? parts.slice(0, idIndex)
      : parts.filter((p) => p !== "none" && p !== "all");

  return {
    id,
    slugPath: slugParts.join("/"),
    filter,
  };
}

/*
 * True for the plain category page and for allowed filters.
 */
export function isAllowedCategoryFilter(parsed) {
  return Boolean(
    parsed && (!parsed.filter || LIBERTY_FILTERS.includes(parsed.filter))
  );
}
