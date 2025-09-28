import React from "react";

export default function LoadingSpinner({ size = 48 }) {
  const style = { width: size, height: size };
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 18 }}>
      <svg style={style} viewBox="0 0 50 50">
        <circle cx="25" cy="25" r="20" fill="none" stroke="rgba(128,0,0,0.12)" strokeWidth="6"></circle>
        <path d="M25 5 A20 20 0 0 1 45 25" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" fill="none">
          <animateTransform attributeName="transform" type="rotate" from="0 25 25" to="360 25 25" dur="1s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  );
}
