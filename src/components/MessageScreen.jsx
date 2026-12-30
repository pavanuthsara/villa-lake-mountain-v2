import LogoMark from "./ui/LogoMark";
import { SITE_NAME } from "../data/site";

/** Full-screen notice for pages that hold a single message. */
const MessageScreen = ({ title, text, children }) => (
  <main id="main" className="on-dark page-enter relative flex min-h-svh flex-col overflow-hidden bg-lagoon text-white">
    <LogoMark className="pointer-events-none absolute -bottom-32 -right-32 h-[34rem] w-[34rem] text-lagoon-line/50" />
    <p className="container-page flex h-header items-center gap-3 font-display text-lg font-semibold tracking-tight">
      <LogoMark className="h-9 w-9" />
      {SITE_NAME}
    </p>
    <div className="container-page relative my-auto py-16">
      <h1 className="max-w-[14ch] text-display">{title}</h1>
      <p className="mt-7 max-w-[48ch] text-lead text-foam">{text}</p>
      <div className="mt-9 flex flex-wrap gap-3">{children}</div>
    </div>
  </main>
);

export default MessageScreen;
