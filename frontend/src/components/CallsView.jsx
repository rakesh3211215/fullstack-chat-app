import { ArrowDownLeft, ArrowUpRight, Phone, PhoneMissed, Search, Video } from "lucide-react";
import Avatar from "./Avatar";

const CallsView = ({ calls, onCall }) => (
  <section className="feature-view">
    <header className="feature-view-header">
      <div>
        <p className="eyebrow">STAY CLOSE</p>
        <h1>Calls</h1>
        <p>Crystal-clear, end-to-end encrypted conversations.</p>
      </div>
      <button className="primary-button">
        <Phone size={17} /> New call
      </button>
    </header>

    <div className="feature-search">
      <Search size={18} />
      <input placeholder="Search call history" />
    </div>

    <div className="calls-hero">
      <div className="calls-hero-copy">
        <span className="secure-pill">DTLS-SRTP ENCRYPTED</span>
        <h2>Bring everyone together.</h2>
        <p>Start a group voice call with up to 32 people or a group video call with up to 12.</p>
        <button>
          <Video size={18} /> Start a group call
        </button>
      </div>
      <div className="call-orbit">
        <Avatar person={{ initials: "RM", color: "violet" }} size="xl" />
        <span className="orbit-person orbit-one">
          <Avatar person={{ initials: "MC", color: "rose" }} size="sm" />
        </span>
        <span className="orbit-person orbit-two">
          <Avatar person={{ initials: "AM", color: "blue" }} size="sm" />
        </span>
        <span className="orbit-person orbit-three">
          <Avatar person={{ initials: "PS", color: "amber" }} size="sm" />
        </span>
      </div>
    </div>

    <div className="section-heading">
      <div>
        <h2>Recent</h2>
        <span>{calls.length} calls</span>
      </div>
      <button>Clear history</button>
    </div>
    <div className="call-list">
      {calls.map((call) => (
        <article key={call.id} className="call-row">
          <Avatar person={call.person} size="lg" online={call.person.online} />
          <div className="call-copy">
            <strong className={call.status === "missed" ? "missed" : ""}>{call.person.name}</strong>
            <span>
              {call.status === "missed" ? (
                <PhoneMissed size={14} />
              ) : call.direction === "incoming" ? (
                <ArrowDownLeft size={14} />
              ) : (
                <ArrowUpRight size={14} />
              )}
              {call.time} · {call.duration}
            </span>
          </div>
          <span className="call-type">{call.type === "video" ? "Video" : "Voice"}</span>
          <button onClick={() => onCall(call.person, call.type)} aria-label={`Call ${call.person.name}`}>
            {call.type === "video" ? <Video size={19} /> : <Phone size={18} />}
          </button>
        </article>
      ))}
    </div>
  </section>
);

export default CallsView;
