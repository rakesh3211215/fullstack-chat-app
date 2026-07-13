import { Camera, Eye, LockKeyhole, MoreHorizontal, Plus, Send } from "lucide-react";
import Avatar from "./Avatar";

const StoriesView = ({ stories, onStoryOpen }) => (
  <section className="feature-view stories-page">
    <header className="feature-view-header">
      <div>
        <p className="eyebrow">24-HOUR MOMENTS</p>
        <h1>Stories</h1>
        <p>Share the small moments with the people who matter.</p>
      </div>
      <button className="primary-button">
        <Camera size={17} /> Create story
      </button>
    </header>

    <div className="your-story-card">
      <div className="story-create-visual">
        <Avatar person={stories[0].person} size="xl" />
        <span>
          <Plus size={18} />
        </span>
      </div>
      <div>
        <span className="secure-pill">YOUR STORY</span>
        <h2>Share something new</h2>
        <p>Post a photo, video, or a colorful text update. It disappears after 24 hours.</p>
      </div>
      <button>
        <LockKeyhole size={16} /> Contacts
      </button>
    </div>

    <div className="section-heading">
      <div>
        <h2>Recent updates</h2>
        <span>Tap a story to view it</span>
      </div>
      <button>Privacy settings</button>
    </div>
    <div className="stories-grid">
      {stories
        .filter((story) => !story.isMine)
        .map((story) => (
          <button
            key={story.id}
            className={`story-card ${story.tone}`}
            onClick={() => onStoryOpen(story)}
          >
            <div className="story-card-top">
              <Avatar person={story.person} size="sm" ring={!story.viewed} />
              <div>
                <strong>{story.person.name}</strong>
                <span>{story.time}</span>
              </div>
              <MoreHorizontal size={18} />
            </div>
            <div className="story-card-art">
              <span>{story.caption}</span>
            </div>
            <div className="story-card-footer">
              <span>
                <Eye size={15} /> {story.viewed ? "Viewed" : "New story"}
              </span>
              <Send size={15} />
            </div>
          </button>
        ))}
    </div>
  </section>
);

export default StoriesView;
