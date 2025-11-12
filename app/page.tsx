"use client";

import { useState, useEffect } from "react";
import TextWidget from "./components/TextWidget";

interface Widget {
  id: string;
  text: string;
}

export default function Home() {
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch widgets on mount
  useEffect(() => {
    fetchWidgets();
  }, []);

  const fetchWidgets = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await fetch('/api/widgets');

      if (!response.ok) {
        throw new Error('Failed to fetch widgets');
      }

      const data = await response.json();
      setWidgets(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const addWidget = async () => {
    try {
      const response = await fetch('/api/widgets', {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to create widget');
      }

      const newWidget = await response.json();
      setWidgets([...widgets, newWidget]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create widget');
    }
  };

    const saveWidget = async (id: string, text: string) => {
    try {
      const response = await fetch(`/api/widgets/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to save widget');
      }

      const updatedWidget = await response.json();
      setWidgets(widgets.map(w => w.id === id ? updatedWidget : w));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save widget');
    }
  };

  const deleteWidget = async (id: string) => {
    try {
      const response = await fetch(`/api/widgets/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete widget');
      }

      setWidgets(widgets.filter(w => w.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete widget');
    }
  };

  useEffect(()=>console.log(widgets),[widgets])

  return (
    <main style={{
      maxWidth: "800px",
      margin: "0 auto",
      padding: "40px 20px"
    }}>
      <div style={{
        marginBottom: "32px"
      }}>
        <h1 style={{
          fontSize: "32px",
          fontWeight: "bold",
          marginBottom: "8px",
          color: "#333"
        }}>
          Text Widgets Manager
        </h1>
        <p style={{
          fontSize: "16px",
          color: "#666",
          marginBottom: "20px"
        }}>
          Add and manage independent text widgets. Text is automatically saved on blur or when you click Save.
        </p>

        <button
          onClick={addWidget}
          style={{
            padding: "10px 20px",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "500"
          }}
        >
          + Add Widget
        </button>
      </div>

      {error && (
        <div style={{
          padding: "12px",
          backgroundColor: "#fff0f0",
          border: "1px solid #ffcccc",
          borderRadius: "4px",
          marginBottom: "20px",
          color: "#cc0000"
        }}>
          Error: {error}
        </div>
      )}

      {isLoading ? (
        <div style={{
          textAlign: "center",
          padding: "40px",
          color: "#666"
        }}>
          Loading widgets...
        </div>
      ) : widgets.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "40px",
          color: "#666",
          backgroundColor: "#fff",
          border: "1px solid #ddd",
          borderRadius: "8px"
        }}>
          No widgets yet. Click "Add Widget" to create one!
        </div>
      ) : (
        <div>
          {widgets.map(widget => (
            <TextWidget
              key={widget.id}
              widget={widget}
              onSave={saveWidget}
              onDelete={deleteWidget}
            />
          ))}
        </div>
      )}
    </main>
  );
}
