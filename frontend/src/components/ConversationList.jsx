import { useMemo, useState } from "react";
import {
  Archive,
  BellOff,
  CheckCheck,
  ChevronDown,
  Edit3,
  MessageCirclePlus,
  MoreHorizontal,
  Pin,
  Search,
  UsersRound,
} from "lucide-react";
import Avatar from "./Avatar";

const filters = ["All", "Unread", "Groups"];

const ConversationList = ({
  conversations,
  selectedId,
  onSelect,
  stories,
  onStoryOpen,
  onNewChat,
  onNewGroup,
}) => {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return conversations.filter((chat) => {
      const matchesQuery =
        !normalized ||
        chat.title.toLowerCase().includes(normalized) ||
        chat.preview.toLowerCase().includes(normalized);
      const matchesFilter =
        filter === "All" ||
        (filter === "Unread" && chat.unread > 0) ||
        (filter === "Groups" && chat.type === "group");
      return matchesQuery && matchesFilter;
    });
  }, [conversations, filter, query]);

  return (
    <section className="conversation-list-panel">
      <header className="list-header">
        <div>
          <p className="eyebrow">YOUR INBOX</p>
          <h1>Messages</h1>
        </div>
        <div className="header-actions">
          <button className="icon-button" onClick={onNewGroup} title="Create group">
            <UsersRound size={19} />
          </button>
          <button className="compose-button" onClick={onNewChat} title="New message">
            <Edit3 size={18} />
          </button>
        </div>
      </header>

      <div className="search-box">
        <Search size={18} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search conversations"
          aria-label="Search conversations"
        />
        <kbd>⌘ K</kbd>
      </div>

      <div className="story-strip">
        {stories.slice(0, 5).map((story) => (
          <button key={story.id} className="story-chip" onClick={() => onStoryOpen(story)}>
            <Avatar person={story.person} size="story" ring={!story.viewed} />
            {story.isMine && <span className="add-story">+</span>}
            <span>{story.isMine ? "Your story" : story.person.name.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      <div className="list-toolbar">
        <div className="filter-tabs">
          {filters.map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
              {item === "Unread" && <span>7</span>}
            </button>
          ))}
        </div>
        <button className="sort-button" aria-label="Sort conversations">
          Recent <ChevronDown size={14} />
        </button>
      </div>

      <div className="conversation-scroll">
        {filtered.length === 0 && (
          <div className="empty-list">
            <MessageCirclePlus size={30} />
            <p>No conversations found</p>
          </div>
        )}
        {filtered.map((chat, index) => (
          <button
            key={chat.id}
            className={`conversation-row ${selectedId === chat.id ? "active" : ""}`}
            onClick={() => onSelect(chat.id)}
          >
            <Avatar person={chat} size="lg" online={chat.online} />
            <div className="conversation-copy">
              <div className="conversation-topline">
                <strong>{chat.title}</strong>
                <time className={chat.unread ? "unread-time" : ""}>{chat.time}</time>
              </div>
              <div className="conversation-preview">
                <p>
                  {!chat.unread && index > 1 && <CheckCheck size={14} />}
                  {chat.preview}
                </p>
                <div className="row-signals">
                  {chat.muted && <BellOff size={13} />}
                  {chat.pinned && <Pin size={13} />}
                  {chat.unread > 0 && <span className="unread-badge">{chat.unread}</span>}
                </div>
              </div>
            </div>
            <MoreHorizontal className="row-menu" size={18} />
          </button>
        ))}
      </div>

      <button className="archived-row">
        <Archive size={18} />
        <span>Archived chats</span>
        <b>3</b>
      </button>
    </section>
  );
};

export default ConversationList;
