import { useState } from "react";
import {
  Bell,
  BellOff,
  ChevronRight,
  FileText,
  Image,
  Link2,
  LockKeyhole,
  Search,
  ShieldAlert,
  Star,
  Timer,
  Trash2,
  UserRoundX,
  UsersRound,
  X,
} from "lucide-react";
import Avatar from "./Avatar";
import { pinnedMessages } from "../data/demoData";

const DetailsPanel = ({ conversation, onClose }) => {
  const [muted, setMuted] = useState(conversation.muted);
  const [starred, setStarred] = useState(false);

  return (
    <aside className="details-panel">
      <header>
        <h2>Chat details</h2>
        <button className="icon-button" onClick={onClose} aria-label="Close details">
          <X size={19} />
        </button>
      </header>

      <div className="details-profile">
        <Avatar person={conversation} size="xl" online={conversation.online} />
        <h3>{conversation.title}</h3>
        <p>{conversation.status}</p>
        <div className="detail-quick-actions">
          <button>
            <Search size={18} />
            <span>Search</span>
          </button>
          <button onClick={() => setMuted(!muted)}>
            {muted ? <BellOff size={18} /> : <Bell size={18} />}
            <span>{muted ? "Unmute" : "Mute"}</span>
          </button>
          <button onClick={() => setStarred(!starred)}>
            <Star size={18} fill={starred ? "currentColor" : "none"} />
            <span>Favorite</span>
          </button>
        </div>
      </div>

      <div className="detail-section">
        <div className="detail-section-title">
          <span>Shared media</span>
          <button>
            View all <ChevronRight size={14} />
          </button>
        </div>
        <div className="media-grid">
          <div className="media-tile media-one">
            <Image size={18} />
          </div>
          <div className="media-tile media-two">
            <Image size={18} />
          </div>
          <div className="media-tile media-three">
            <Image size={18} />
          </div>
        </div>
        <div className="detail-link-row">
          <Link2 size={17} />
          <span>12 links</span>
          <ChevronRight size={16} />
        </div>
        <div className="detail-link-row">
          <FileText size={17} />
          <span>8 documents</span>
          <ChevronRight size={16} />
        </div>
      </div>

      <div className="detail-section">
        <div className="detail-section-title">
          <span>Pinned messages</span>
          <button>
            {pinnedMessages.length} <ChevronRight size={14} />
          </button>
        </div>
        <div className="pinned-list">
          {pinnedMessages.slice(0, 2).map((message) => (
            <button key={message}>
              <span />
              <p>{message}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="detail-section detail-settings-list">
        <button>
          <Timer size={18} />
          <div>
            <strong>Disappearing messages</strong>
            <small>Off</small>
          </div>
          <ChevronRight size={16} />
        </button>
        <button>
          <LockKeyhole size={18} />
          <div>
            <strong>Encryption</strong>
            <small>Messages are end-to-end encrypted</small>
          </div>
          <ChevronRight size={16} />
        </button>
        {conversation.type === "group" && (
          <button>
            <UsersRound size={18} />
            <div>
              <strong>Group members</strong>
              <small>{conversation.members.length + 1} participants</small>
            </div>
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      <div className="detail-section danger-list">
        <button>
          <UserRoundX size={18} />
          Block {conversation.title.split(" ")[0]}
        </button>
        <button>
          <ShieldAlert size={18} />
          Report conversation
        </button>
        <button>
          <Trash2 size={18} />
          Delete chat
        </button>
      </div>
    </aside>
  );
};

export default DetailsPanel;
