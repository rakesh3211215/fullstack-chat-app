import { ChevronLeft, ChevronRight, Eye, Heart, MoreHorizontal, Send, X } from "lucide-react";
import Avatar from "./Avatar";

const StoryViewer = ({ story, stories, onChange, onClose }) => {
  const currentIndex = stories.findIndex((item) => item.id === story.id);
  const go = (direction) => {
    const nextIndex = (currentIndex + direction + stories.length) % stories.length;
    onChange(stories[nextIndex]);
  };

  return (
    <div className="story-viewer">
      <div className={`story-viewer-card ${story.tone}`}>
        <div className="story-progress">
          {stories.map((item, index) => (
            <i key={item.id} className={index <= currentIndex ? "complete" : ""} />
          ))}
        </div>
        <header>
          <Avatar person={story.person} size="sm" />
          <div>
            <strong>{story.person.name}</strong>
            <span>{story.time}</span>
          </div>
          <button>
            <MoreHorizontal size={20} />
          </button>
          <button onClick={onClose}>
            <X size={21} />
          </button>
        </header>
        <div className="story-focus">
          <span>{story.caption}</span>
          <small>Tap and hold to pause</small>
        </div>
        <footer>
          <div className="story-reply">
            <input placeholder={`Reply to ${story.person.name.split(" ")[0]}…`} />
            <button>
              <Send size={18} />
            </button>
          </div>
          <button>
            <Heart size={22} />
          </button>
        </footer>
        <div className="story-views">
          <Eye size={15} /> 184
        </div>
      </div>
      <button className="story-arrow previous" onClick={() => go(-1)}>
        <ChevronLeft size={26} />
      </button>
      <button className="story-arrow next" onClick={() => go(1)}>
        <ChevronRight size={26} />
      </button>
    </div>
  );
};

export default StoryViewer;
