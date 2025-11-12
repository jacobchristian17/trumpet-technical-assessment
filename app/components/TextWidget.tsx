"use client";

import { useState } from "react";

interface Widget {
  id: string;
  text: string;
}

interface TextWidgetProps {
  widget: Widget;
  onSave: (id: string, text: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function TextWidget({ widget, onSave, onDelete }: TextWidgetProps) {
  const [text, setText] = useState(widget.text);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSave(widget.id, text);
    } finally {
      setIsSaving(false);
    }
  };

  const handleBlur = async () => {
    // Only save if text has changed
    if (text !== widget.text) {
      await handleSave();
    }
  };

  const handleDelete = async () => {
    await onDelete(widget.id);
  };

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
        onBlur={handleBlur}
        rows={5}
        placeholder="Enter text here..."
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: "8px",
          fontSize: "14px",
          fontFamily: "inherit",
          border: "1px solid #ddd",
          color: "black",
          borderRadius: "4px",
          resize: "vertical"
        }}
      />
      <div style={{ marginTop: "8px", display: "flex", gap: "8px" }}>
        <button
          onClick={handleSave}
          disabled={isSaving}
          style={{
            padding: "6px 12px",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: isSaving ? "not-allowed" : "pointer",
            fontSize: "14px"
          }}
        >
          {isSaving ? "Saving..." : "Save"}
        </button>
        <button
          onClick={handleDelete}
          disabled={isSaving}
          style={{
            padding: "6px 12px",
            backgroundColor: "#ff4444",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: isSaving ? "not-allowed" : "pointer",
            fontSize: "14px"
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
