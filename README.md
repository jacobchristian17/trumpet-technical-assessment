# Trumpet Technical Assessment - Text Widgets Manager

A Next.js 14 application for managing independent text widgets with backend persistence. Built with TypeScript and the App Router.

## Features

- ✅ Add and remove text widgets dynamically
- ✅ Each widget maintains independent text state
- ✅ Backend persistence via Next.js API routes with in-memory storage
- ✅ Widget state persists across page refreshes (until server restart)
- ✅ Support for large text strings (1000+ characters)
- ✅ Auto-save on blur and manual save button
- ✅ Clean, modern UI with responsive design
- ✅ Full TypeScript support
- ✅ Docker support


## Architecture

### Backend
- **In-memory store** (`app/api/widgets/store.ts`): Module-scoped singleton for widget storage
- **API Routes:**
  - `GET /api/widgets` - List all widgets
  - `POST /api/widgets` - Create a new widget
  - `GET /api/widgets/[id]` - Get a single widget
  - `PUT /api/widgets/[id]` - Update widget text
  - `DELETE /api/widgets/[id]` - Delete a widget

### Frontend
- **Main Page** (`app/page.tsx`): Client component managing widget list and API interactions
- **TextWidget Component** (`app/components/TextWidget.tsx`): Independent widget with local state management
- **Layout** (`app/layout.tsx`): Root layout with metadata

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd trumpet-exam
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting
npm run lint         # Run ESLint

# Docker
docker build -t trumpet-assessment .
docker run -p 3000:3000 trumpet-assessment
```

## Usage

1. **Add Widget**: Click the "+ Add Widget" button to create a new text widget
2. **Edit Text**: Type in the textarea - text auto-saves when you click outside (blur) or click the "Save" button
3. **Delete Widget**: Click the "Delete" button to remove a widget
4. **Persistence**: Refresh the page - your widgets and their text will be restored (until server restart)


## Design Decisions & Tradeoffs

### 1. In-Memory Storage
**Decision:** Use a module-scoped object for storage instead of a database.

**Pros:**
- Simple implementation for the assessment scope
- No external dependencies
- Fast read/write operations
- Supports persistence across requests

**Cons:**
- Data lost on server restart
- Not suitable for production
- No multi-instance support

**Rationale:** This is for technical assessment for simplicity and demonstration of skillls

### 2. TypeScript
**Decision:** Use TypeScript instead of JavaScript.

**Pros:**
- Type safety prevents runtime errors
- Better IDE support and autocomplete
- Easier to maintain and refactor
- Self-documenting code

**Cons:**
- Slightly more verbose
- Additional compilation step

**Rationale:** TypeScript is industry standard and provides better developer experience.

### 3. Inline Styles
**Decision:** Use inline styles instead of CSS modules or Tailwind.

**Pros:**
- No additional dependencies
- Component-scoped by default
- Simple for small projects

**Cons:**
- Less maintainable at scale
- No CSS optimization
- Verbose for complex styling

**Rationale:** Used this styling for faster development, avoids switching between files for styling


## API Documentation

### GET /api/widgets
Returns all widgets.

**Response:** `200 OK`
```json
[
  { "id": "uuid-1", "text": "Widget text" },
  { "id": "uuid-2", "text": "Another widget" }
]
```

### POST /api/widgets
Creates a new widget with empty text.

**Response:** `201 Created`
```json
{ "id": "uuid-3", "text": "" }
```

### GET /api/widgets/[id]
Returns a single widget.

**Response:** `200 OK` or `404 Not Found`

### PUT /api/widgets/[id]
Updates widget text.

**Request Body:**
```json
{ "text": "Updated text" }
```

**Response:** `200 OK` or `404 Not Found`

### DELETE /api/widgets/[id]
Deletes a widget.

**Response:** `204 No Content` or `404 Not Found`

## Known Limitations

1. **Data Persistence:** Data is lost when the server restarts (intentional for this assessment)
2. **No Authentication:** No user accounts or authentication system
3. **Single Server:** In-memory storage doesn't work with multiple server instances
4. **No Real-time Updates:** Changes from one client don't automatically appear in another

## Future Improvements

With more time, I would add:

- **Database persistence** (PostgreSQL or SQLite)
- **Rich text editing** with a WYSIWYG editor
- **Drag-and-drop** widget reordering
- **Unit and integration tests** with Jest and React Testing Library
- **End-to-end tests** with Playwright or Cypress
- **Error boundaries** for graceful error handling
- **Loading skeletons** for better perceived performance

## Technical Notes

### Next.js 14 Dynamic Routes
In Next.js 14, the `params` object in dynamic routes is now a Promise and must be awaited:

```typescript
export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params; // Must await!
  // ...
}
```

### Docker Build
The Dockerfile uses multi-stage builds to optimize image size:
1. **deps:** Install dependencies
2. **builder:** Build the application
3. **runner:** Production runtime with minimal files

The `output: 'standalone'` option in `next.config.js` enables Next.js to create a minimal production build.

## Author

**Jacob Guanzing**
Technical Assessment Submission for Trumpet
November 2025

## License

This project is created for evaluation purposes as part of Trumpet's technical assessment.
