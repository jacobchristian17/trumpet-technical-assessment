"use client";

import { useState } from "react";

interface Widget {
  id: string;
  text: string;
}

interface TextWidgetProps {
  widget: Widget;
}

export default function TextWidget({ widget }: TextWidgetProps) {
  const [text, setText] = useState(widget.text);

  return (
    <div style={{
      border: "1px solid #999",
      padding: "12px",
      marginBottom: "12px",
      borderRadius: "4px",
      backgroundColor: "#fff"
    }}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
        placeholder="Enter text here..."
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: "8px",
          fontSize: "14px",
          fontFamily: "inherit",
          border: "1px solid #ddd",
          borderRadius: "4px",
          resize: "vertical"
        }}
      />
      <div style={{ marginTop: "8px", display: "flex", gap: "8px" }}>
        <button
          style={{
            padding: "6px 12px",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          Save
        </button>
        <button
          style={{
            padding: "6px 12px",
            backgroundColor: "#ff4444",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
