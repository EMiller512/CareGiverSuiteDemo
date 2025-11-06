import React from 'react';

const MoodGaugeIcon = ({ size = 32, color = '#f97316', context = 'dashboard' }) => {
  // Scale emoji size proportionally (about 56% of icon size works well)
  const emojiSize = Math.round(size * 0.56);
  
  // Calculate exact pixel positions based on arc endpoints in 24x24 viewBox
  // Arc path: M3 15a9 9 0 0 1 18 0
  // Left endpoint: (3, 15) -> (3/24)*size, (15/24)*size
  // Right endpoint: (21, 15) -> (21/24)*size, (15/24)*size
  
  let leftX, rightX, arcY;
  
  if (context === 'setup') {
    // Setup page positioning - works for unscaled SVGs
    if (size < 28) {
      // Tile selection area (size 24)
      leftX = (3 / 24) * size;
      rightX = (21 / 24) * size;
      arcY = (15 / 24) * size;
    } else {
      // Tile rearrangement area (size 32, but not CSS scaled)
      // Use mathematical positioning based on viewBox coordinates
      leftX = (3 / 24) * size;
      rightX = (21 / 24) * size;
      arcY = (15 / 24) * size;
    }
  } else {
    // Dashboard positioning - compensates for CSS scaling (32px -> 39px)
    // Base positions (optimized for size 32 with CSS scaling to 39px)
    leftX = (3 / 24) * size + 1; // Move frown right by 1px
    rightX = (21 / 24) * size + (emojiSize * 0.5) - 2; // Move smiley right by half width, then left by 2px
    arcY = (15 / 24) * size + 3; // Move both down by 3px
    
    // Conditional adjustments for smaller sizes (if dashboard ever uses size 24)
    if (size < 28) {
      arcY = arcY - (emojiSize * 0.5); // Move both UP by half emoji width
      rightX = rightX - (emojiSize * 0.5); // Move smiley LEFT by half emoji width
    }
  }
  
  return (
    <div style={{ position: 'relative', display: 'inline-block', width: size, height: size }}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ display: 'block' }}
      >
        {/* Gauge arc */}
        <path d="M3 15a9 9 0 0 1 18 0" />
        {/* Gauge needle */}
        <path d="M12 15l5 -7" />
      </svg>
      {/* Frown emoji */}
      <span
        style={{
          position: 'absolute',
          left: `${leftX}px`,
          top: `${arcY}px`,
          fontSize: `${emojiSize}px`,
          color: color,
          fontWeight: 400,
          transform: 'translateX(-50%)',
          lineHeight: 1,
        }}
      >
        ☹︎
      </span>
      {/* Smiley emoji */}
      <span
        style={{
          position: 'absolute',
          left: `${rightX}px`,
          top: `${arcY}px`,
          fontSize: `${emojiSize}px`,
          color: color,
          fontWeight: 400,
          transform: 'translateX(-50%)',
          lineHeight: 1,
        }}
      >
        ☺︎
      </span>
    </div>
  );
};

export default MoodGaugeIcon;

