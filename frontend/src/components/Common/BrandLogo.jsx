import React from "react";

/**
 * Unified SmartHrms Brand Logo using /smarthrms-logo.png and /favicon.svg.
 * Supports variants: "primary", "dark", "compact", and "icon".
 */
const BrandLogo = ({ variant = "primary", size = 34 }) => {
  const isIconOnly = variant === "icon";
  const isCompact = variant === "compact";
  const publicUrl = process.env.PUBLIC_URL || "";

  if (isIconOnly) {
    return (
      <img
        src={`${publicUrl}/favicon.svg`}
        alt="SmartHrms"
        style={{
          height: size,
          width: size,
          objectFit: "contain",
          display: "block",
          flexShrink: 0
        }}
      />
    );
  }

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        userSelect: "none",
        flexShrink: 0
      }}
    >
      <img
        src={`${publicUrl}/smarthrms-logo.png`}
        alt="SmartHrms"
        style={{
          height: isCompact ? Math.max(24, size - 6) : size,
          width: "auto",
          objectFit: "contain",
          display: "block"
        }}
      />
    </span>
  );
};

export default BrandLogo;
