import { useLayoutEffect, useState, type ReactNode } from "react";
import { createBrowserHistory } from "@remix-run/router";
import { Router } from "react-router-dom";
import { useLanguage } from "@/i18n";
import { languageRoot, localizedPath } from "@/lib/paths";

/**
 * `BrowserRouter`, with the visitor's language in the address.
 *
 * Turkish pages live under `/tr/` (see `lib/paths`). Everything inside sees
 * the address without that prefix and every link gets it added, so no page or
 * component has to know which language's address it is on.
 *
 * ## Why not `BrowserRouter` with a basename
 *
 * Its basename cannot change while it is mounted: the address it remembers
 * would no longer start with the new one, and it renders nothing. Remounting
 * it on a switch would throw away the state of the lab on screen. So the
 * address is rewritten as it is read: the router always receives the current
 * page under the current language, and the address bar follows.
 *
 * ## Who decides
 *
 * On arrival the address does: `/tr/` opens in Turkish (`readLanguage`). From
 * then on the language does, so going Back to a page first seen in the other
 * language shows it in the one chosen since.
 */
export function AddressRouter({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const [history] = useState(() => createBrowserHistory({ v5Compat: true }));
  const [{ action, location }, setState] = useState({
    action: history.action,
    location: history.location,
  });

  useLayoutEffect(() => history.listen(setState), [history]);

  useLayoutEffect(() => {
    const { pathname, search, hash } = window.location;
    const address = localizedPath(pathname, language);
    if (address === pathname) return;
    // The prototype's own method: the analytics script wraps the one on
    // `window.history` to count page views, and the same page in the other
    // language is not another view.
    History.prototype.replaceState.call(
      window.history,
      window.history.state,
      "",
      address + search + hash,
    );
  }, [language, location]);

  return (
    <Router
      basename={languageRoot(language)}
      location={{ ...location, pathname: localizedPath(location.pathname, language) }}
      navigationType={action}
      navigator={history}
    >
      {children}
    </Router>
  );
}
