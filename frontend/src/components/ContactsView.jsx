import { Ban, MessageCircle, Phone, Plus, QrCode, Search, UserPlus, Video } from "lucide-react";
import Avatar from "./Avatar";

const ContactsView = ({ people, onMessage, onCall }) => (
  <section className="feature-view contacts-page">
    <header className="feature-view-header">
      <div>
        <p className="eyebrow">YOUR NETWORK</p>
        <h1>Contacts</h1>
        <p>{people.length} contacts are already using imo.</p>
      </div>
      <div className="header-actions">
        <button className="secondary-button">
          <QrCode size={17} /> My QR
        </button>
        <button className="primary-button">
          <UserPlus size={17} /> Add contact
        </button>
      </div>
    </header>

    <div className="feature-search">
      <Search size={18} />
      <input placeholder="Search by name or phone number" />
    </div>

    <div className="contact-discovery">
      <span>
        <Plus size={20} />
      </span>
      <div>
        <strong>Find more friends on imo</strong>
        <p>Sync your phone contacts securely to see who is here.</p>
      </div>
      <button>Sync contacts</button>
    </div>

    <div className="section-heading">
      <div>
        <h2>All contacts</h2>
        <span>Sorted alphabetically</span>
      </div>
    </div>
    <div className="contact-grid">
      {people.map((person) => (
        <article key={person.id} className="contact-card">
          <div className="contact-card-top">
            <Avatar person={person} size="xl" online={person.online} />
            <div>
              <h3>{person.name}</h3>
              <p>{person.status}</p>
            </div>
          </div>
          <p className="contact-about">{person.about}</p>
          <div className="contact-card-actions">
            <button onClick={() => onMessage(person)}>
              <MessageCircle size={17} /> Message
            </button>
            <button onClick={() => onCall(person, "voice")} aria-label={`Call ${person.name}`}>
              <Phone size={17} />
            </button>
            <button onClick={() => onCall(person, "video")} aria-label={`Video call ${person.name}`}>
              <Video size={18} />
            </button>
          </div>
          <button className="block-contact" aria-label={`Block ${person.name}`}>
            <Ban size={14} />
          </button>
        </article>
      ))}
    </div>
  </section>
);

export default ContactsView;
