import MessageScreen from "../components/MessageScreen";
import { channels } from "../data/site";
import { useDocumentTitle } from "../lib/useDocumentTitle";

function SiteUnderMaintainance() {
  useDocumentTitle("Under maintenance");

  return (
    <MessageScreen
      title="We’ll be back shortly"
      text="The Villa Lake Mountain by Artios website is under maintenance. You can still reach us with a message, for bookings or anything else."
    >
      <a href={channels.whatsapp.url} target="_blank" rel="noopener noreferrer" className="btn btn-light">
        Message on WhatsApp
      </a>
      {channels.telegram.url && (
        <a href={channels.telegram.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
          Message on Telegram
        </a>
      )}
    </MessageScreen>
  );
}

export default SiteUnderMaintainance;
