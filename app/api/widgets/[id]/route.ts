import { NextRequest, NextResponse } from 'next/server';
import { getWidget, updateWidget, deleteWidget } from '../store';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

/**
 * GET /api/widgets/[id]
 * Returns a single widget by ID
 */
export async function GET(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const widget = getWidget(id);

    if (!widget) {
      return NextResponse.json(
        { error: 'Widget not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(widget, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch widget' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/widgets/[id]
 * Updates a widget's text
 */
export async function PUT(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { text } = body;

    if (typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Invalid request body: text must be a string' },
        { status: 400 }
      );
    }

    const widget = updateWidget(id, text);

    if (!widget) {
      return NextResponse.json(
        { error: 'Widget not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(widget, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update widget' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/widgets/[id]
 * Deletes a widget
 */
export async function DELETE(
  request: NextRequest,
  { params }: RouteParams
) {
  try {
    const { id } = await params;
    const success = deleteWidget(id);

    if (!success) {
      return NextResponse.json(
        { error: 'Widget not found' },
        { status: 404 }
      );
    }

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete widget' },
      { status: 500 }
    );
  }
}
