import { Link } from "react-router-dom";
import MessageScreen from "../components/MessageScreen";
import { useDocumentTitle } from "../lib/useDocumentTitle";

function NotFound() {
  useDocumentTitle("Page not found");

  return (
    <MessageScreen
      title="This path doesn’t lead to the lake"
      text="The page you were looking for isn’t here. It may have moved, or the link may be mistyped."
    >
      <Link to="/" className="btn btn-light">Go to the home page</Link>
      <Link to="/#villas" className="btn btn-ghost-light">See the villas</Link>
    </MessageScreen>
  );
}

export default NotFound;
