# WorkshopOS - AI Engineering Workshop Platform

## Project Overview
WorkshopOS is a digital engineering workshop assistant that transforms project ideas into detailed, buildable engineering guides.

## Core Principles
- **Technical Utility Over Generic AI**: Output must be practically buildable, not filler.
- **Structured Engineering Truth**: AI output must map to a strict engineering schema.
- **Verified vs Suggested**: Distinguish between AI suggestions and verified physical tests.
- **Engineering Workbench UX**: The UI should feel like a technical tool, not a chatbot.

## Tech Stack
- **Frontend**: Next.js 15+, TypeScript, Tailwind CSS, Shadcn UI.
- **Backend**: Next.js API Routes, Prisma ORM.
- **Database**: PostgreSQL.
- **AI**: LangChain/LangGraph for multi-agent orchestration (Architect, Circuit Engineer, Embedded Programmer, etc.).
- **Diagrams**: Mermaid.js / SVG for circuit mapping.

## Development Workflow
1. **Architecture First**: Define schemas and API contracts before implementation.
2. **MVP Focus**: Project generation -> Component List -> Wiring -> Code -> Testing -> Troubleshooting.
3. **Verification**: Implement a cross-check layer to ensure Pin-map matches Code.

## Project Structure
- `/src/app`: Next.js App Router pages and API routes.
- `/src/components`: UI components (divided by `ui`, `project`, `inventory`).
- `/src/lib`: Core utilities, database clients, and AI orchestrator.
- `/src/types`: Shared TypeScript interfaces for the Project Schema.
- `/prisma`: Database schemas and migrations.

## Command Cheat Sheet
- `npm run dev`: Start development server.
- `npx prisma generate`: Regenerate Prisma client.
- `npx prisma db push`: Sync schema to DB.
- `npm run build`: Build for production.
