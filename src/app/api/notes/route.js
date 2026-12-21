import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'src', 'data', 'visitorNotes.json');
const ALLOWED_COLORS = ['peach', 'mint', 'lavender', 'sky', 'butter'];

async function readNotes() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function GET() {
  const notes = await readNotes();
  return NextResponse.json({ notes });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? '').trim().slice(0, 40);
    const role = String(body?.role ?? '').trim().slice(0, 50);
    const message = String(body?.message ?? '').trim().slice(0, 180);
    const color = ALLOWED_COLORS.includes(body?.color) ? body.color : 'peach';

    if (!name || !message) {
      return NextResponse.json(
        { error: 'Name and note message are required.' },
        { status: 400 }
      );
    }

    const existing = await readNotes();
    const note = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      role: role || 'Visitor',
      message,
      color,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    };

    const updated = [note, ...existing].slice(0, 60);
    try {
      await fs.writeFile(DATA_FILE, JSON.stringify(updated, null, 2), 'utf8');
    } catch {
      // Read-only filesystem fallback: client still persists locally
    }

    return NextResponse.json({ note }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    );
  }
}
