import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  ChevronDown,
  File,
  Image,
  Info,
  Laugh,
  Link2,
  MapPin,
  Mic,
  MoreVertical,
  Paperclip,
  Pause,
  Phone,
  Play,
  Reply,
  Search,
  Send,
  Smile,
  Sparkles,
  Trash2,
  Video,
  X,
} from "lucide-react";
import Avatar from "./Avatar";
import { waveform } from "../data/demoData";

const emojis = ["❤️", "👍", "😂", "😮", "😢", "🙏"];

const VoiceMessage = ({ duration }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="voice-message">
      <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>
        {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
      </button>
      <div className="waveform">
        {waveform.map((height, index) => (
          <i
            key={`${height}-${index}`}
            className={playing && index < 8 ? "played" : ""}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <span>{duration}</span>
    </div>
  );
};

const MessageStatus = ({ status }) => {
  if (status === "read") return <CheckCheck size={14} />;
  if (status === "delivered") return <CheckCheck size={14} />;
  return <Check size={14} />;
};

const ConversationView = ({
  conversation,
  messages,
  draft,
  onDraftChange,
  onSend,
  onBack,
  onOpenDetails,
  onCall,
  onReact,
  onDelete,
  onEdit,
}) => {
  const [replyingTo, setReplyingTo] = useState(null);
  const [editing, setEditing] = useState(null);
  const [menuMessage, setMenuMessage] = useState(null);
  const [reactionMessage, setReactionMessage] = useState(null);
  const [showAttachments, setShowAttachments] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [searching, setSearching] = useState(false);
  const [messageQuery, setMessageQuery] = useState("");
  const [recording, setRecording] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, conversation.id]);

  useEffect(() => {
    setReplyingTo(null);
    setEditing(null);
    setMenuMessage(null);
    setMessageQuery("");
    setSearching(false);
  }, [conversation.id]);

  const visibleMessages = useMemo(() => {
    if (!messageQuery.trim()) return messages;
    const query = messageQuery.toLowerCase();
    return messages.filter((message) => message.text?.toLowerCase().includes(query));
  }, [messageQuery, messages]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    if (editing) {
      onEdit(editing.id, text);
      setEditing(null);
    } else {
      onSend({ text, replyTo: replyingTo?.text });
      setReplyingTo(null);
    }
    onDraftChange("");
  };

  const beginEdit = (message) => {
    setEditing(message);
    onDraftChange(message.text);
    setMenuMessage(null);
  };

  const cancelComposerMode = () => {
    setReplyingTo(null);
    setEditing(null);
    if (editing) onDraftChange("");
  };

  const sendAttachment = (type) => {
    const content = {
      image: { type: "image", text: "Shared a new photo" },
      document: { type: "document", text: "Project-outline.pdf" },
      location: { type: "location", text: "Live location · 15 min" },
      contact: { type: "contact", text: "Maya Chen" },
    }[type];
    onSend(content);
    setShowAttachments(false);
  };

  return (
    <section className="conversation-view">
      <header className="conversation-header">
        <div className="conversation-person">
          <button className="mobile-back" onClick={onBack} aria-label="Back">
            <ArrowLeft size={20} />
          </button>
          <Avatar person={conversation} size="md" online={conversation.online} />
          <button className="person-copy" onClick={onOpenDetails}>
            <strong>{conversation.title}</strong>
            <span>
              {conversation.online && <i />}
              {conversation.status}
            </span>
          </button>
        </div>
        <div className="conversation-actions">
          <button onClick={() => onCall("voice")} aria-label="Start voice call">
            <Phone size={19} />
          </button>
          <button onClick={() => onCall("video")} aria-label="Start video call">
            <Video size={20} />
          </button>
          <button onClick={() => setSearching(!searching)} aria-label="Search messages">
            <Search size={20} />
          </button>
          <button onClick={onOpenDetails} aria-label="Conversation details">
            <Info size={20} />
          </button>
          <button aria-label="More options">
            <MoreVertical size={20} />
          </button>
        </div>
      </header>

      {searching && (
        <div className="message-search">
          <Search size={16} />
          <input
            autoFocus
            value={messageQuery}
            onChange={(event) => setMessageQuery(event.target.value)}
            placeholder="Search in this conversation"
          />
          <span>{visibleMessages.length} results</span>
          <button onClick={() => setSearching(false)} aria-label="Close search">
            <X size={16} />
          </button>
        </div>
      )}

      <div className="encryption-notice">
        <Sparkles size={14} />
        Messages and calls are end-to-end encrypted. No one outside this chat can read them.
      </div>

      <div className="message-scroll">
        <div className="date-divider">
          <span>Today</span>
        </div>
        {visibleMessages.map((message) => {
          const mine = message.senderId === "me";
          return (
            <article
              key={message.id}
              className={`message-line ${mine ? "mine" : "theirs"}`}
              onMouseLeave={() => {
                if (menuMessage === message.id) setMenuMessage(null);
                if (reactionMessage === message.id) setReactionMessage(null);
              }}
            >
              {!mine && conversation.type === "group" && (
                <Avatar
                  person={{
                    initials: message.senderName?.slice(0, 2) || "IM",
                    color: message.senderId === "priya" ? "amber" : "blue",
                  }}
                  size="xs"
                />
              )}
              <div className="message-stack">
                {!mine && message.senderName && (
                  <span className="message-sender">{message.senderName}</span>
                )}
                <div className="message-content-row">
                  {mine && (
                    <div className="message-hover-actions">
                      <button onClick={() => setReactionMessage(message.id)}>
                        <Smile size={15} />
                      </button>
                      <button onClick={() => setReplyingTo(message)}>
                        <Reply size={15} />
                      </button>
                      <button onClick={() => setMenuMessage(message.id)}>
                        <ChevronDown size={15} />
                      </button>
                    </div>
                  )}
                  <div className={`message-bubble ${message.type ? `message-${message.type}` : ""}`}>
                    {message.replyTo && (
                      <div className="reply-quote">
                        <span>Replying to</span>
                        <p>{message.replyTo}</p>
                      </div>
                    )}
                    {message.type === "image" && (
                      <div className="shared-image" aria-label="Shared coffee shop photo">
                        <div className="image-sun" />
                        <div className="image-building">
                          <i />
                          <i />
                          <i />
                        </div>
                        <div className="image-table" />
                      </div>
                    )}
                    {message.type === "voice" && <VoiceMessage duration={message.duration} />}
                    {message.type === "document" && (
                      <div className="document-message">
                        <span>
                          <File size={20} />
                        </span>
                        <div>
                          <strong>{message.text}</strong>
                          <small>PDF · 2.4 MB</small>
                        </div>
                      </div>
                    )}
                    {message.type === "location" && (
                      <div className="location-message">
                        <MapPin size={22} />
                        <div>
                          <strong>Live location</strong>
                          <small>Shared for 15 minutes</small>
                        </div>
                      </div>
                    )}
                    {message.type === "contact" && (
                      <div className="document-message">
                        <Avatar person={{ initials: "MC", color: "rose" }} size="xs" />
                        <div>
                          <strong>{message.text}</strong>
                          <small>Contact card</small>
                        </div>
                      </div>
                    )}
                    {message.type !== "voice" && message.type !== "document" && (
                      <p>{message.text}</p>
                    )}
                    <div className="message-meta">
                      {message.edited && <span>edited</span>}
                      <time>{message.time}</time>
                      {mine && <MessageStatus status={message.status} />}
                    </div>
                    {reactionMessage === message.id && (
                      <div className="reaction-picker">
                        {emojis.map((emoji) => (
                          <button
                            key={emoji}
                            onClick={() => {
                              onReact(message.id, emoji);
                              setReactionMessage(null);
                            }}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    )}
                    {menuMessage === message.id && (
                      <div className="message-menu">
                        <button
                          onClick={() => {
                            setReplyingTo(message);
                            setMenuMessage(null);
                          }}
                        >
                          <Reply size={14} /> Reply
                        </button>
                        {mine && (
                          <button onClick={() => beginEdit(message)}>
                            <Link2 size={14} /> Edit message
                          </button>
                        )}
                        <button
                          className="danger"
                          onClick={() => {
                            onDelete(message.id);
                            setMenuMessage(null);
                          }}
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                  {!mine && (
                    <div className="message-hover-actions">
                      <button onClick={() => setReactionMessage(message.id)}>
                        <Smile size={15} />
                      </button>
                      <button onClick={() => setReplyingTo(message)}>
                        <Reply size={15} />
                      </button>
                      <button onClick={() => setMenuMessage(message.id)}>
                        <ChevronDown size={15} />
                      </button>
                    </div>
                  )}
                </div>
                {Object.entries(message.reactions || {}).length > 0 && (
                  <div className={`reaction-summary ${mine ? "reaction-mine" : ""}`}>
                    {Object.entries(message.reactions).map(([emoji, users]) => (
                      <button key={emoji} onClick={() => onReact(message.id, emoji)}>
                        {emoji} <span>{users.length}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
        {conversation.online && (
          <div className="typing-row">
            <Avatar person={conversation} size="xs" />
            <div className="typing-bubble">
              <i />
              <i />
              <i />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <footer className="composer-shell">
        {(replyingTo || editing) && (
          <div className="composer-context">
            <div>
              <span>{editing ? "Editing message" : `Replying to ${conversation.title}`}</span>
              <p>{editing?.text || replyingTo?.text}</p>
            </div>
            <button onClick={cancelComposerMode}>
              <X size={17} />
            </button>
          </div>
        )}

        <div className="composer-row">
          <div className="attachment-wrap">
            <button
              className={`composer-icon ${showAttachments ? "active" : ""}`}
              onClick={() => setShowAttachments(!showAttachments)}
              aria-label="Add attachment"
            >
              <Paperclip size={20} />
            </button>
            {showAttachments && (
              <div className="attachment-menu">
                <button onClick={() => sendAttachment("image")}>
                  <span className="attachment-image">
                    <Image size={18} />
                  </span>
                  Photos & videos
                </button>
                <button onClick={() => sendAttachment("document")}>
                  <span className="attachment-file">
                    <File size={18} />
                  </span>
                  Document
                </button>
                <button onClick={() => sendAttachment("location")}>
                  <span className="attachment-location">
                    <MapPin size={18} />
                  </span>
                  Location
                </button>
              </div>
            )}
          </div>
          <form className="message-composer" onSubmit={handleSubmit}>
            <div className="emoji-wrap">
              <button
                type="button"
                onClick={() => setShowEmoji(!showEmoji)}
                aria-label="Choose emoji"
              >
                <Laugh size={20} />
              </button>
              {showEmoji && (
                <div className="emoji-menu">
                  {["😀", "😂", "🥰", "😎", "🤔", "👏", "🎉", "🔥", "❤️", "👍"].map(
                    (emoji) => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => {
                          onDraftChange(`${draft}${emoji}`);
                          setShowEmoji(false);
                        }}
                      >
                        {emoji}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
            <input
              value={draft}
              onChange={(event) => onDraftChange(event.target.value)}
              placeholder={`Message ${conversation.title}`}
              aria-label="Message"
            />
            {draft.trim() ? (
              <button type="submit" className="send-button" aria-label="Send message">
                <Send size={18} fill="currentColor" />
              </button>
            ) : (
              <button
                type="button"
                className={`mic-button ${recording ? "recording" : ""}`}
                onClick={() => {
                  if (recording) {
                    onSend({ type: "voice", duration: "0:08" });
                  }
                  setRecording(!recording);
                }}
                aria-label={recording ? "Send voice note" : "Record voice note"}
              >
                <Mic size={20} />
              </button>
            )}
          </form>
        </div>
        <div className="composer-help">
          {recording ? (
            <span className="recording-label">Recording voice note · tap microphone to send</span>
          ) : (
            <span>
              Press <kbd>Enter</kbd> to send
            </span>
          )}
        </div>
      </footer>
    </section>
  );
};

export default ConversationView;
