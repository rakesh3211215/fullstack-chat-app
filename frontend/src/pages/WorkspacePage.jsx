import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import AppSidebar from "../components/AppSidebar";
import CallOverlay from "../components/CallOverlay";
import CallsView from "../components/CallsView";
import ComposeModal from "../components/ComposeModal";
import ContactsView from "../components/ContactsView";
import ConversationList from "../components/ConversationList";
import ConversationView from "../components/ConversationView";
import DetailsPanel from "../components/DetailsPanel";
import ProfileView from "../components/ProfileView";
import SettingsView from "../components/SettingsView";
import StoriesView from "../components/StoriesView";
import StoryViewer from "../components/StoryViewer";
import {
  currentUser,
  initialConversations,
  initialMessages,
  people,
  recentCalls,
  stories,
} from "../data/demoData";

const getStoredTheme = () => localStorage.getItem("imo-theme") === "dark";

const WorkspacePage = () => {
  const [activeView, setActiveView] = useState("chats");
  const [conversations, setConversations] = useState(initialConversations);
  const [messages, setMessages] = useState(initialMessages);
  const [selectedId, setSelectedId] = useState(initialConversations[0].id);
  const [drafts, setDrafts] = useState({});
  const [showDetails, setShowDetails] = useState(true);
  const [activeCall, setActiveCall] = useState(null);
  const [activeStory, setActiveStory] = useState(null);
  const [composeMode, setComposeMode] = useState(null);
  const [darkMode, setDarkMode] = useState(getStoredTheme);

  const selectedConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === selectedId),
    [conversations, selectedId]
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("imo-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const selectConversation = (id) => {
    setSelectedId(id);
    setConversations((items) =>
      items.map((item) => (item.id === id ? { ...item, unread: 0 } : item))
    );
    setActiveView("chats");
  };

  const sendMessage = (payload) => {
    if (!selectedConversation) return;
    const message = {
      id: `message-${Date.now()}`,
      senderId: "me",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "sent",
      reactions: {},
      ...payload,
    };
    setMessages((state) => ({
      ...state,
      [selectedId]: [...(state[selectedId] || []), message],
    }));
    setConversations((items) =>
      items.map((item) =>
        item.id === selectedId
          ? {
              ...item,
              preview:
                payload.type === "voice"
                  ? `Voice message · ${payload.duration}`
                  : payload.text,
              time: "Now",
            }
          : item
      )
    );
    window.setTimeout(() => {
      setMessages((state) => ({
        ...state,
        [selectedId]: state[selectedId].map((item) =>
          item.id === message.id ? { ...item, status: "read" } : item
        ),
      }));
    }, 800);
  };

  const reactToMessage = (messageId, emoji) => {
    setMessages((state) => ({
      ...state,
      [selectedId]: state[selectedId].map((message) => {
        if (message.id !== messageId) return message;
        const current = message.reactions?.[emoji] || [];
        const next = current.includes("me")
          ? current.filter((user) => user !== "me")
          : [...current, "me"];
        const reactions = { ...message.reactions, [emoji]: next };
        if (!next.length) delete reactions[emoji];
        return { ...message, reactions };
      }),
    }));
  };

  const deleteMessage = (messageId) => {
    setMessages((state) => ({
      ...state,
      [selectedId]: state[selectedId].filter((message) => message.id !== messageId),
    }));
    toast.success("Message deleted for you");
  };

  const editMessage = (messageId, text) => {
    setMessages((state) => ({
      ...state,
      [selectedId]: state[selectedId].map((message) =>
        message.id === messageId ? { ...message, text, edited: true } : message
      ),
    }));
    toast.success("Message updated");
  };

  const startCall = (personOrType, maybeType) => {
    if (typeof personOrType === "string") {
      setActiveCall({
        person: selectedConversation,
        type: personOrType,
      });
    } else {
      setActiveCall({ person: personOrType, type: maybeType });
    }
  };

  const startChat = (person) => {
    const existing = conversations.find((item) => item.id === person.id);
    if (!existing) {
      const nextConversation = {
        ...person,
        title: person.name,
        type: "direct",
        preview: "Start a new conversation",
        time: "Now",
        unread: 0,
        muted: false,
        pinned: false,
        members: [person.id],
      };
      setConversations((items) => [nextConversation, ...items]);
      setMessages((state) => ({ ...state, [person.id]: [] }));
    }
    setComposeMode(null);
    selectConversation(person.id);
  };

  const createGroup = (name, members, announcementOnly) => {
    const id = `group-${Date.now()}`;
    const conversation = {
      id,
      title: name,
      type: "group",
      initials: name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      color: "violet",
      online: false,
      status: `${members.length + 1} members · You are admin`,
      preview: announcementOnly ? "Announcement group created" : "Group created",
      time: "Now",
      unread: 0,
      muted: false,
      pinned: false,
      members: members.map((member) => member.id),
    };
    setConversations((items) => [conversation, ...items]);
    setMessages((state) => ({
      ...state,
      [id]: [
        {
          id: `system-${Date.now()}`,
          senderId: "me",
          text: `You created “${name}”`,
          time: "Now",
          status: "read",
          reactions: {},
        },
      ],
    }));
    setComposeMode(null);
    setSelectedId(id);
    setActiveView("chats");
    toast.success("Group created");
  };

  const openView = (view) => {
    setActiveView(view);
    if (view !== "chats") setShowDetails(false);
  };

  return (
    <main className="imo-app">
      <AppSidebar
        currentUser={currentUser}
        activeView={activeView}
        onViewChange={openView}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((value) => !value)}
      />

      {activeView === "chats" && (
        <div className={`chat-workspace ${showDetails ? "details-open" : ""}`}>
          <ConversationList
            conversations={conversations}
            selectedId={selectedId}
            onSelect={selectConversation}
            stories={stories}
            onStoryOpen={setActiveStory}
            onNewChat={() => setComposeMode("chat")}
            onNewGroup={() => setComposeMode("group")}
          />
          {selectedConversation && (
            <ConversationView
              conversation={selectedConversation}
              messages={messages[selectedId] || []}
              draft={drafts[selectedId] || ""}
              onDraftChange={(value) =>
                setDrafts((state) => ({ ...state, [selectedId]: value }))
              }
              onSend={sendMessage}
              onBack={() => setSelectedId(null)}
              onOpenDetails={() => setShowDetails((value) => !value)}
              onCall={startCall}
              onReact={reactToMessage}
              onDelete={deleteMessage}
              onEdit={editMessage}
            />
          )}
          {showDetails && selectedConversation && (
            <DetailsPanel conversation={selectedConversation} onClose={() => setShowDetails(false)} />
          )}
        </div>
      )}

      {activeView === "calls" && <CallsView calls={recentCalls} onCall={startCall} />}
      {activeView === "stories" && (
        <StoriesView stories={stories} onStoryOpen={setActiveStory} />
      )}
      {activeView === "contacts" && (
        <ContactsView people={people} onMessage={startChat} onCall={startCall} />
      )}
      {activeView === "settings" && (
        <SettingsView
          currentUser={currentUser}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((value) => !value)}
        />
      )}
      {activeView === "profile" && <ProfileView currentUser={currentUser} />}

      {composeMode && (
        <ComposeModal
          mode={composeMode}
          people={people}
          onClose={() => setComposeMode(null)}
          onStartChat={startChat}
          onCreateGroup={createGroup}
        />
      )}
      {activeCall && <CallOverlay call={activeCall} onEnd={() => setActiveCall(null)} />}
      {activeStory && (
        <StoryViewer
          story={activeStory}
          stories={stories.filter((story) => !story.isMine)}
          onChange={setActiveStory}
          onClose={() => setActiveStory(null)}
        />
      )}
    </main>
  );
};

export default WorkspacePage;
