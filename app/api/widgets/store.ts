// In-memory storage for widgets
// Module-scoped singleton - persists across requests during server lifetime

export interface Widget {
  id: string;
  text: string;
}

// In-memory store
const widgets: Record<string, Widget> = {};

/**
 * Get all widgets as an array
 */
export function getWidgets(): Widget[] {
  return Object.values(widgets);
}

/**
 * Get a single widget by ID
 */
export function getWidget(id: string): Widget | null {
  return widgets[id] || null;
}

/**
 * Create a new widget with empty text
 */
export function createWidget(): Widget {
  const id = crypto.randomUUID();
  widgets[id] = { id, text: "" };
  return widgets[id];
}

/**
 * Update a widget's text
 */
export function updateWidget(id: string, text: string): Widget | null {
  if (!widgets[id]) return null;
  widgets[id].text = text;
  return widgets[id];
}

/**
 * Delete a widget
 */
export function deleteWidget(id: string): boolean {
  const exists = !!widgets[id];
  delete widgets[id];
  return exists;
}

/**
 * Reset all widgets (for testing)
 */
export function resetStore(): void {
  Object.keys(widgets).forEach(key => delete widgets[key]);
}
