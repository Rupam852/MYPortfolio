"use client";

import { useEffect, useRef, useState } from "react";
import { Search, ArrowUpRight, Copy, Check, Download, X } from "lucide-react";
import { profile, projects, type Project } from "@/data/portfolio";
import { downloadResumePdf } from "@/lib/generateResumePdf";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  projectList?: Project[];
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  projectList = projects,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setQuery("");
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    const onCloseEvent = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", onCloseEvent);
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }
    return () => {
      dialog.removeEventListener("close", onCloseEvent);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  const filteredProjects = projectList.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const navigateSection = (id: string) => {
    dialogRef.current?.close();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cmd-palette-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto mt-[12vh] w-[min(92vw,34rem)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-0 text-[var(--text)] shadow-2xl"
    >
      <h1 id="cmd-palette-title" className="visually-hidden">
        Quick Command Palette
      </h1>
      <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
        <Search className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects, tech stack, or sections..."
          aria-label="Search commands and projects"
          className="w-full bg-transparent text-sm placeholder-[var(--text-muted)] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close command palette"
          className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-muted)] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[55vh] overflow-y-auto p-2 space-y-3">
        {/* Quick Actions */}
        <div>
          <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Quick Actions
          </div>
          <button
            type="button"
            onClick={() => {
              dialogRef.current?.close();
              downloadResumePdf();
            }}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-[var(--surface-muted)] cursor-pointer"
          >
            <span>Download Resume (PDF)</span>
            <Download className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition hover:bg-[var(--surface-muted)] cursor-pointer"
          >
            <span>Copy Email ({profile.email})</span>
            {copied ? (
              <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
            )}
          </button>
          <div className="grid grid-cols-2 gap-1 px-1">
            {[
              { label: "Projects", id: "projects" },
              { label: "Tech Stack", id: "skills" },
              { label: "Journey", id: "experience" },
              { label: "Contact", id: "contact" },
            ].map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => navigateSection(sec.id)}
                className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-sm transition hover:bg-[var(--surface-muted)] cursor-pointer"
              >
                <span>Go to {sec.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div>
          <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Projects ({filteredProjects.length})
          </div>
          {filteredProjects.length === 0 ? (
            <p className="px-3 py-4 text-center text-xs text-[var(--text-muted)]">
              No matching projects found.
            </p>
          ) : (
            <div className="space-y-1">
              {filteredProjects.slice(0, 7).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    dialogRef.current?.close();
                    onSelectProject(p);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-[var(--surface-muted)] cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-medium">{p.title}</div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {p.subtitle}
                    </div>
                  </div>
                  <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                    {p.category}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
