import React from "react";
import { AlertTriangle, VideoOff } from "lucide-react"; // nice warning icons

export default function LiveCameraFeed({ alert, onSelect }) {
  const severityColors = {
    High: "bg-red-500",
    Medium: "bg-yellow-500",
    Low: "bg-green-500",
  };

  
  const warningVideoMap = {
    Fire: "/videos/fire_alert.mp4",
    Intrusion: "/videos/intrusion_alert.mp4",
    Crowd: "/videos/crowd_warning.mp4",
  };

  
  const videoSrc =
    alert.videoUrl || warningVideoMap[alert.type] || null;

  return (
    <div
      onClick={() => onSelect(alert)}
      className="cursor-pointer bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:scale-[1.02]"
    >
      <div className="relative aspect-video bg-black flex items-center justify-center">
        {videoSrc ? (
          <video
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            src={videoSrc}
          />
        ) : (
          <div className="flex flex-col items-center text-gray-400">
            <VideoOff size={40} className="mb-2" />
            <span className="text-sm">No Live Feed</span>
          </div>
        )}

      
        <span
          className={`absolute top-2 right-2 text-xs text-white px-2 py-1 rounded ${severityColors[alert.severity]}`}
        >
          {alert.severity}
        </span>

        
        {videoSrc && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
            LIVE
          </span>
        )}
      </div>

      <div className="p-3">
        <h4 className="font-semibold text-white">{alert.type}</h4>
        <p className="text-sm text-gray-400">
          {alert.zone} • {alert.time}
        </p>
      </div>
    </div>
  );
}
