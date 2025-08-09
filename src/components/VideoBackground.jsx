import React from 'react';

const VideoBackground = ({ videoSrc, children }) => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
        {/* Add WebM fallback for better compression */}
        <source src={videoSrc.replace('.mp4', '.webm')} type="video/webm" />
        Your browser does not support HTML5 video.
      </video>

      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content (title, buttons, etc.) */}
      <div className="relative z-10 h-full flex items-center justify-center text-white">
        {children}
      </div>
    </div>
  );
};

export default VideoBackground;