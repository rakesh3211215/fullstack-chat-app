import { useEffect, useState } from "react";
import {
  Captions,
  ChevronUp,
  CircleStop,
  Mic,
  MicOff,
  MonitorUp,
  MoreHorizontal,
  Pause,
  PhoneOff,
  RotateCcw,
  ShieldCheck,
  Video,
  VideoOff,
  Volume2,
} from "lucide-react";
import Avatar from "./Avatar";

const formatDuration = (seconds) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

const CallOverlay = ({ call, onEnd }) => {
  const [muted, setMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(call.type === "voice");
  const [sharing, setSharing] = useState(false);
  const [recording, setRecording] = useState(false);
  const [held, setHeld] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={`call-overlay ${videoOff ? "voice-call" : "video-call"}`}>
      <div className="call-ambient ambient-one" />
      <div className="call-ambient ambient-two" />
      <header className="call-topbar">
        <div>
          <span className="call-quality">
            <i />
            <i />
            <i />
            <i />
          </span>
          <strong>Excellent connection</strong>
        </div>
        <span>
          <ShieldCheck size={15} /> End-to-end encrypted
        </span>
      </header>

      <div className="call-stage">
        <Avatar person={call.person} size="call" />
        <h2>{call.person.name}</h2>
        <p>{held ? "Call on hold" : videoOff ? "Voice call" : "Video call"}</p>
        <time>{formatDuration(seconds)}</time>
        {recording && (
          <span className="recording-consent">
            <i /> Recording · Everyone has been notified
          </span>
        )}
        {sharing && <span className="sharing-label">You are sharing your screen</span>}
      </div>

      <div className="call-controls">
        <div className="call-control-wrap">
          <button className={muted ? "active" : ""} onClick={() => setMuted(!muted)}>
            {muted ? <MicOff size={23} /> : <Mic size={23} />}
          </button>
          <span>{muted ? "Unmute" : "Mute"}</span>
        </div>
        <div className="call-control-wrap">
          <button className={videoOff ? "active" : ""} onClick={() => setVideoOff(!videoOff)}>
            {videoOff ? <VideoOff size={24} /> : <Video size={24} />}
          </button>
          <span>{videoOff ? "Start video" : "Stop video"}</span>
        </div>
        <div className="call-control-wrap">
          <button className={sharing ? "active" : ""} onClick={() => setSharing(!sharing)}>
            <MonitorUp size={23} />
          </button>
          <span>Share</span>
        </div>
        <div className="call-control-wrap">
          <button className={held ? "active" : ""} onClick={() => setHeld(!held)}>
            {held ? <RotateCcw size={22} /> : <Pause size={22} />}
          </button>
          <span>{held ? "Resume" : "Hold"}</span>
        </div>
        <div className="call-control-wrap">
          <button className={recording ? "record-active" : ""} onClick={() => setRecording(!recording)}>
            <CircleStop size={22} />
          </button>
          <span>Record</span>
        </div>
        <div className="call-control-wrap">
          <button className="hangup" onClick={onEnd}>
            <PhoneOff size={25} />
          </button>
          <span>End</span>
        </div>
      </div>

      <div className="call-secondary-controls">
        <button>
          <Volume2 size={18} /> Speaker <ChevronUp size={14} />
        </button>
        <button>
          <Captions size={18} /> Captions
        </button>
        <button>
          <MoreHorizontal size={19} /> More
        </button>
      </div>
    </div>
  );
};

export default CallOverlay;
