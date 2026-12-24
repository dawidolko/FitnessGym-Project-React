/*
 * Title, description and canonical address after a change of page inside the
 * application. The first load already has them from the build.
 */
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import routes from "../routes-meta.json";

const ORIGIN = "https://fitnessgym.dawidolko.pl";
export const withSlash = (path) => path.replace(/\/?$/, "/");

function put(tag, key, name, field, value) {
  let node = document.head.querySelector(`${tag}[${key}="${name}"]`);
  if (!node) {
    node = document.createElement(tag);
    node.setAttribute(key, name);
    document.head.append(node);
  }
  node.setAttribute(field, value);
}

export function useHead() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const route = routes.find((item) => item.path === withSlash(pathname));
    document.title = route ? route.title : "Page not found | FitnessGym";
    put("meta", "name", "robots", "content", route && !route.noindex ? "index, follow" : "noindex, follow");
    if (route) {
      put("meta", "name", "description", "content", route.description);
      put("link", "rel", "canonical", "href", ORIGIN + route.path);
    }
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
}
