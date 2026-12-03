import { ViewTransition } from "react";

/**
 * Page-to-page transition. A template re-mounts on every navigation (unlike the
 * layout), so the outgoing page plays its exit and the incoming page its enter.
 * The same calm crossfade runs for links and for the browser's back/forward
 * buttons; the header and footer stay anchored (see globals.css → "Page transitions").
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
