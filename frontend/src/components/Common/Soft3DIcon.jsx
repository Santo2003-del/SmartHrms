import React from "react";

/**
 * Soft-3D dimensional icon badge inspired by the Helper support UI reference:
 * combines a warm peach clay-style layered backdrop with a crisp Lucide outline icon.
 */
export const Soft3DIcon = ({ icon: Icon, size = 22, boxSize = 52, tone = "orange" }) => {
  const palette =
    tone === "emerald"
      ? {
          back: "#D1FAE5",
          front: "linear-gradient(145deg, #FFFFFF 0%, #ECFDF5 100%)",
          border: "#A7F3D0",
          color: "#059669",
        }
      : {
          back: "#FFD9C5",
          front: "linear-gradient(145deg, #FFFFFF 0%, #FFF1E8 100%)",
          border: "rgba(244, 81, 11, 0.22)",
          color: "#F4510B",
        };

  return (
    <div
      style={{
        position: "relative",
        width: boxSize,
        height: boxSize,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      {/* Offset soft peach organic depth layer */}
      <span
        style={{
          position: "absolute",
          top: 2,
          right: 2,
          width: Math.round(boxSize * 0.72),
          height: Math.round(boxSize * 0.72),
          borderRadius: "42% 58% 48% 52% / 48% 42% 58% 52%",
          background: palette.back,
          zIndex: 0,
        }}
      />
      {/* Elevated matte 3D tile holding the crisp Lucide outline icon */}
      <span
        style={{
          position: "relative",
          zIndex: 1,
          width: Math.round(boxSize * 0.84),
          height: Math.round(boxSize * 0.84),
          borderRadius: 14,
          background: palette.front,
          border: `1px solid ${palette.border}`,
          boxShadow: "inset 0 2px 3px rgba(255,255,255,0.9), 0 4px 10px -4px rgba(244, 81, 11, 0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: palette.color,
        }}
      >
        {Icon && <Icon size={size} strokeWidth={1.9} />}
      </span>
    </div>
  );
};

export default Soft3DIcon;
