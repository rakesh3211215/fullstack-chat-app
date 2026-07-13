import { useMemo, useState } from "react";
import { Check, Link2, Search, Send, UsersRound } from "lucide-react";
import Avatar from "./Avatar";
import Modal from "./Modal";

const ComposeModal = ({ mode, people, onClose, onStartChat, onCreateGroup }) => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]);
  const [groupName, setGroupName] = useState("");
  const [announcementOnly, setAnnouncementOnly] = useState(false);

  const results = useMemo(() => {
    const normalized = query.toLowerCase();
    return people.filter(
      (person) =>
        person.name.toLowerCase().includes(normalized) || person.phone.includes(query.trim())
    );
  }, [people, query]);

  const togglePerson = (person) => {
    if (mode === "chat") {
      onStartChat(person);
      return;
    }
    setSelected((items) =>
      items.some((item) => item.id === person.id)
        ? items.filter((item) => item.id !== person.id)
        : [...items, person]
    );
  };

  return (
    <Modal
      title={mode === "group" ? "Create a new group" : "New message"}
      subtitle={
        mode === "group"
          ? "Add up to 1,000 members and choose group permissions."
          : "Start a private, end-to-end encrypted chat."
      }
      onClose={onClose}
      size="sm"
    >
      {mode === "group" && (
        <div className="group-name-field">
          <span>
            <UsersRound size={20} />
          </span>
          <input
            value={groupName}
            onChange={(event) => setGroupName(event.target.value)}
            placeholder="Group name"
          />
          <small>{groupName.length}/60</small>
        </div>
      )}

      {selected.length > 0 && (
        <div className="selected-people">
          {selected.map((person) => (
            <button key={person.id} onClick={() => togglePerson(person)}>
              <Avatar person={person} size="xs" />
              <span>{person.name.split(" ")[0]}</span>
              <b>×</b>
            </button>
          ))}
        </div>
      )}

      <div className="modal-search">
        <Search size={17} />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search contacts"
        />
      </div>

      <div className="modal-people-list">
        {results.map((person) => {
          const isSelected = selected.some((item) => item.id === person.id);
          return (
            <button key={person.id} onClick={() => togglePerson(person)}>
              <Avatar person={person} size="md" online={person.online} />
              <div>
                <strong>{person.name}</strong>
                <span>{person.phone}</span>
              </div>
              {mode === "group" && <i className={isSelected ? "selected" : ""}>{isSelected && <Check size={14} />}</i>}
              {mode === "chat" && <Send size={17} />}
            </button>
          );
        })}
      </div>

      {mode === "group" && (
        <div className="group-modal-footer">
          <label>
            <input
              type="checkbox"
              checked={announcementOnly}
              onChange={(event) => setAnnouncementOnly(event.target.checked)}
            />
            <span>
              <strong>Announcement group</strong>
              <small>Only admins can send messages</small>
            </span>
          </label>
          <button
            className="primary-button"
            disabled={!groupName.trim() || selected.length < 1}
            onClick={() => onCreateGroup(groupName.trim(), selected, announcementOnly)}
          >
            Create group
          </button>
        </div>
      )}

      {mode === "chat" && (
        <button className="invite-link-row">
          <span><Link2 size={18} /></span>
          <div>
            <strong>Invite someone to imo</strong>
            <small>Share your personal invite link</small>
          </div>
        </button>
      )}
    </Modal>
  );
};

export default ComposeModal;
