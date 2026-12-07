import { getRouteApi } from "@tanstack/react-router";
import type { SiteLists } from "./public-posts";

const rootApi = getRouteApi("__root__");

const EMPTY: SiteLists = { slides: [], featured: [], latest: [], editorPicks: [], liked: [] };

/** Kök rotada yüklenen slider/sidebar/footer listeleri */
export function useSiteLists(): SiteLists {
  return (rootApi.useLoaderData() as SiteLists | undefined) ?? EMPTY;
}
