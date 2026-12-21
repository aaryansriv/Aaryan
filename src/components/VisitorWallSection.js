'use client';

import { useEffect, useState } from 'react';
import { HOST_NOTE, NOTE_COLORS } from '../data/wallData';
import FlowButton from './FlowButton';

const STORAGE_KEY = 'aaryan-visitor-notes-v1';

function StickyNoteCard({ note, tilt = '0deg', onWriteClick }) {
  if (note.isPlaceholder) {
    return (
      <button
        type="button"
        className="sticky-wall-card is-placeholder"
        style={{ '--nr': tilt }}
        onClick={onWriteClick}
      >
        <span className="sw-placeholder-title">Your note could be here.</span>
        <span className="sw-placeholder-cta">Write one ↗</span>
      </button>
    );
  }

  const initial = (note.name || 'V').charAt(0).toUpperCase();

  return (
    <article
      className={`sticky-wall-card sw--${note.color || 'peach'}`}
      style={{ '--nr': tilt }}
    >
      <p className="sw-msg">{note.message}</p>
      <div className="sw-author">
        <span className="sw-avatar" aria-hidden="true">
          {initial}
        </span>
        <div className="sw-meta">
          <strong>{note.name}</strong>
          <span>
            {note.role}
            {note.createdAt ? ` · ${note.createdAt}` : ''}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function VisitorWallSection() {
  const [notes, setNotes] = useState([]);
  const [composerOpen, setComposerOpen] = useState(false);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [color, setColor] = useState('peach');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Load persisted notes from API + localStorage fallback
  useEffect(() => {
    let active = true;

    async function load() {
      let localNotes = [];
      try {
        const cached = localStorage.getItem(STORAGE_KEY);
        if (cached) localNotes = JSON.parse(cached) || [];
      } catch {
        // ignore storage errors
      }

      try {
        const res = await fetch('/api/notes');
        if (res.ok) {
          const data = await res.json();
          const serverNotes = Array.isArray(data.notes) ? data.notes : [];
          if (!active) return;

          // Merge any local-only notes not yet on server
          const seen = new Set(serverNotes.map((n) => n.id));
          const merged = [
            ...serverNotes,
            ...localNotes.filter((n) => !seen.has(n.id)),
          ];
          setNotes(merged);
          return;
        }
      } catch {
        // fallback to local notes
      }

      if (active) setNotes(localNotes);
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a short note.');
      return;
    }

    setSubmitting(true);
    setError('');

    const fallbackNote = {
      id: `local-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'Visitor',
      message: message.trim(),
      color,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
    };

    let savedNote = fallbackNote;
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          role: role.trim(),
          message: message.trim(),
          color,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.note) savedNote = data.note;
      }
    } catch {
      // keep local fallback
    }

    setNotes((prev) => {
      const next = [savedNote, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    setName('');
    setRole('');
    setMessage('');
    setComposerOpen(false);
    setSubmitting(false);
  };

  // Combine host note + real visitor notes + a single invite slot (zero repeated dummy placeholders)
  const allRealNotes = [HOST_NOTE, ...notes];
  const wallItems = [
    ...allRealNotes,
    { id: 'placeholder-invite', isPlaceholder: true },
  ];

  const useMarquee = allRealNotes.length >= 4;
  const row1 = wallItems.filter((_, i) => i % 2 === 0);
  const row2 = wallItems.filter((_, i) => i % 2 === 1);
  const tilts = ['-2deg', '1.5deg', '-1.2deg', '2deg', '-1.8deg'];

  return (
    <section className="visitor-wall" id="visitorWall">
      <div className="wrap">
        <div className="vw-header-bar">
          <div className="vw-title-block">
            <h2 className="vw-heading">
              <span className="vw-dot" aria-hidden="true" />
              Before you leave,
              <br />
              leave a note.
            </h2>
            <p className="vw-sub">
              Say hi, share feedback, or tell me what you&apos;re building. It goes up on the wall.
            </p>
          </div>

          <div className="vw-actions">
            <FlowButton
              text="Write a note"
              size="sm"
              variant="accent"
              onClick={() => setComposerOpen(true)}
            />
          </div>
        </div>
      </div>

      {!useMarquee ? (
        <div className="wrap">
          <div className="vw-grid">
            {wallItems.map((item, idx) => (
              <StickyNoteCard
                key={item.id}
                note={item}
                tilt={tilts[idx % tilts.length]}
                onWriteClick={() => setComposerOpen(true)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="vw-marquees">
          <div className="marquee-track r1">
            <div className="marquee-group">
              {row1.map((item, idx) => (
                <StickyNoteCard
                  key={item.id}
                  note={item}
                  tilt={tilts[idx % tilts.length]}
                  onWriteClick={() => setComposerOpen(true)}
                />
              ))}
            </div>
            <div className="marquee-group" aria-hidden="true">
              {row1.map((item, idx) => (
                <StickyNoteCard
                  key={`dup-${item.id}`}
                  note={item}
                  tilt={tilts[idx % tilts.length]}
                  onWriteClick={() => setComposerOpen(true)}
                />
              ))}
            </div>
          </div>

          <div className="marquee-track r2">
            <div className="marquee-group reverse">
              {row2.map((item, idx) => (
                <StickyNoteCard
                  key={item.id}
                  note={item}
                  tilt={tilts[(idx + 2) % tilts.length]}
                  onWriteClick={() => setComposerOpen(true)}
                />
              ))}
            </div>
            <div className="marquee-group reverse" aria-hidden="true">
              {row2.map((item, idx) => (
                <StickyNoteCard
                  key={`dup2-${item.id}`}
                  note={item}
                  tilt={tilts[(idx + 2) % tilts.length]}
                  onWriteClick={() => setComposerOpen(true)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Note Composer Modal */}
      {composerOpen && (
        <div
          className="vw-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="noteComposerTitle"
          onClick={() => setComposerOpen(false)}
        >
          <div className="vw-modal" onClick={(e) => e.stopPropagation()}>
            <div className="vw-modal-head">
              <div>
                <h3 id="noteComposerTitle">Leave a sticky note</h3>
                <p>Drop a quick note, feedback, or what you&apos;re building.</p>
              </div>
              <button
                type="button"
                className="vw-modal-close"
                aria-label="Close note composer"
                onClick={() => setComposerOpen(false)}
              >
                ✕
              </button>
            </div>

            <form className="vw-form" onSubmit={handleSubmit}>
              <div className="vw-color-row">
                <span>Note color</span>
                <div className="vw-swatches">
                  {NOTE_COLORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`vw-swatch ${color === c.id ? 'is-selected' : ''}`}
                      style={{ background: c.hex }}
                      aria-label={c.label}
                      onClick={() => setColor(c.id)}
                    />
                  ))}
                </div>
              </div>

              <label className="vw-field">
                <span>Your note</span>
                <textarea
                  rows={3}
                  maxLength={180}
                  placeholder="Say hi, share feedback, or tell me what you're building..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
                <small>{message.length}/180</small>
              </label>

              <div className="vw-field-row">
                <label className="vw-field">
                  <span>Your name</span>
                  <input
                    type="text"
                    maxLength={40}
                    placeholder="e.g. Rohan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </label>

                <label className="vw-field">
                  <span>Role / Company (optional)</span>
                  <input
                    type="text"
                    maxLength={50}
                    placeholder="e.g. SWE · Acme"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                </label>
              </div>

              {error && <p className="vw-form-error">{error}</p>}

              <div className="vw-form-foot">
                <FlowButton
                  type="submit"
                  text={submitting ? 'Pinning...' : 'Pin to wall'}
                  variant="accent"
                  disabled={submitting}
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
