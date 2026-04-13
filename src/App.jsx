import { useState } from "react";

const palette = [
  { hex: "#111111", name: "Obsidian" },
  { hex: "#1a1a2e", name: "Midnight" },
  { hex: "#2a9d8f", name: "Teal" },
  { hex: "#e63946", name: "Crimson" },
  { hex: "#457b9d", name: "Steel" },
  { hex: "#e9c46a", name: "Amber" },
  { hex: "#f4a261", name: "Sienna" },
  { hex: "#6d6875", name: "Mauve" },
];

export default function BgColorChanger() {
  const [active, setActive] = useState(palette[0]);

  const s = {
    page: {
      fontFamily: "monospace",
      maxWidth: 680,
      margin: "40px auto",
      padding: "0 24px",
    },
    stage: {
      background: active.hex,
      borderRadius: 12,
      padding: "8rem 2rem",
      transition: "background 0.4s ease",
      marginBottom: 16,
    },
    name: {
      fontSize: 28,
      fontWeight: 700,
      color: "#fff",
      margin: "0 0 4px",
      letterSpacing: -1,
    },
    hex: { fontSize: 13, color: "rgba(255,255,255,0.5)", margin: 0 },
    swatches: {
      display: "flex",
      flexWrap: "wrap",
      gap: 10,
      justifyContent: "center",
    },
    swatch: (c) => ({
      width: 48,
      height: 48,
      borderRadius: "50%",
      background: c.hex,
      cursor: "pointer",
      border: active.hex === c.hex ? "3px solid #fff" : "3px solid transparent",
      outline: active.hex === c.hex ? `2px solid ${c.hex}` : "none",
      transition: "transform 0.15s",
    }),
    tag: { fontSize: 12, color: "#aaa", marginBottom: 16 },
  };

  return (
    <div style={s.page}>
      <p style={s.tag}>BG Color Changer</p>
      <div style={s.stage}>
        <p style={s.name}>{active.name}</p>
        <p style={s.hex}>{active.hex}</p>
      </div>
      <div style={s.swatches}>
        {palette.map((c) => (
          <div
            key={c.hex}
            style={s.swatch(c)}
            onClick={() => setActive(c)}
            title={c.name}
          />
        ))}
      </div>
    </div>
  );
}
