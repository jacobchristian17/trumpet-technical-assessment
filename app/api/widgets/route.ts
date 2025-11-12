import { NextRequest, NextResponse } from 'next/server';
import { getWidgets, createWidget } from './store';

/**
 * GET /api/widgets
 * Returns all widgets
 */
export async function GET() {
  try {
    const widgets = getWidgets();
    return NextResponse.json(widgets, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch widgets' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/widgets
 * Creates a new widget with empty text
 */
export async function POST() {
  try {
    const widget = createWidget();
    return NextResponse.json(widget, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create widget' },
      { status: 500 }
    );
  }
}
