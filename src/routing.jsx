import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export const RouteContext = createContext(() => {});

export function RouteLink({ to, children, onClick, className = "", ...props }) {
  const navigate = useContext(RouteContext);

  return (
    <a
      href={to}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }
        event.preventDefault();
        navigate(to);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

export function useRouter() {
  const readLocation = () => {
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    return `${path}${window.location.search}`;
  };
  const [location, setLocation] = useState(readLocation);

  const navigate = useCallback((to) => {
    if (!to) return;
    window.history.pushState({}, "", to);
    setLocation(readLocation());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onPopState = () => setLocation(readLocation());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const [pathname, search = ""] = location.split("?");
  return {
    location,
    pathname: pathname || "/",
    params: new URLSearchParams(search),
    navigate,
  };
}
