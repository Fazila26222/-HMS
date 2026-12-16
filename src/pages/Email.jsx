import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { api } from "../client";

const BLUE = "#2f7cff";

const MY_EMAIL = "admin@newlife.com";

/* Where doctor / patient / staff emails come from (tables in db.json).
   Change table and column names to match your own data. */
const CONTACT_SOURCES = [
  { table: "doctors",  label: "Doctor",  nameCol: "name", emailCol: "email" },
  { table: "patients", label: "Patient", nameCol: "name", emailCol: "email" },
  { table: "staff",    label: "Staff",   nameCol: "name", emailCol: "email" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FOLDERS = [
  { id: "inbox", label: "Inbox" },
  { id: "sent",  label: "Sent" },
  { id: "trash", label: "Trash" },
];

/* attachment limits (files are stored inside db.json as base64) */
const MAX_FILES = 5;
const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB each
const ACCEPTED = ".pdf,.png,.jpg,.jpeg,.doc,.docx,.txt";

/* ---------- icons ---------- */
const Icon = ({ d, className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);
const icons = {
  edit: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  trash: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6",
  reply: "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 6 6v3",
  forward: "M15 14l5-5-5-5M20 9H10a6 6 0 0 0-6 6v3",
  restore: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5",
  refresh: "M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  close: "M18 6L6 18M6 6l12 12",
  clip: "M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
};

/* ---------- helpers ---------- */
const formatWhen = (iso, long = false) => {
  const d = new Date(iso);
  if (long) return d.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
  return d.toDateString() === new Date().toDateString()
    ? d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
    : d.toLocaleDateString([], { month: "short", day: "numeric" });
};

const formatSize = (bytes = 0) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

const readAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(`Could not read "${file.name}".`));
    reader.readAsDataURL(file);
  });

const emptyCompose = { to: [], toInput: "", subject: "", body: "", attachments: [] };

/* ---------- page ---------- */
export default function Email() {
  const [emails, setEmails] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [folder, setFolder] = useState("inbox");
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [compose, setCompose] = useState(null); // null = closed
  const [composeError, setComposeError] = useState("");
  const [showSug, setShowSug] = useState(false);
  const [sending, setSending] = useState(false);
  const fileInputRef = useRef(null);

  /* load this mailbox */
  const loadEmails = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.getAll(
        "emails",
        `?owner_email=${encodeURIComponent(MY_EMAIL)}&_sort=created_at&_order=desc`
      );
      setEmails(data || []);
    } catch (err) {
      setError(`${err.message} (is "npm run db" running?)`);
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadEmails(); }, [loadEmails]);

  /* load doctor, patient and staff emails */
  useEffect(() => {
    (async () => {
      const all = [];
      for (const s of CONTACT_SOURCES) {
        try {
          const data = await api.getAll(s.table);
          (data || []).forEach((r) => {
            if (r[s.emailCol]) {
              all.push({ name: r[s.nameCol] || r[s.emailCol], email: r[s.emailCol], label: s.label });
            }
          });
        } catch (err) {
          console.warn(`Contacts: could not read "${s.table}":`, err.message);
        }
      }
      setContacts(all);
    })();
  }, []);

  const nameOf = (addr) =>
    contacts.find((c) => c.email.toLowerCase() === (addr || "").toLowerCase())?.name || addr;

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase();
    return emails.filter(
      (e) =>
        e.folder === folder &&
        (!q ||
          [e.subject, e.body, e.from_email, e.to_email, ...(e.attachments || []).map((a) => a.name)]
            .join(" ")
            .toLowerCase()
            .includes(q))
    );
  }, [emails, folder, search]);

  const unread = emails.filter((e) => e.folder === "inbox" && !e.is_read).length;
  const selected = emails.find((e) => e.id === selectedId && e.folder === folder) || null;

  const patch = (id, changes) =>
    setEmails((list) => list.map((e) => (e.id === id ? { ...e, ...changes } : e)));

  /* open an email and mark it read */
  async function openEmail(e) {
    setSelectedId(e.id);
    if (e.folder === "inbox" && !e.is_read) {
      patch(e.id, { is_read: true });
      try {
        await api.update("emails", e.id, { is_read: true });
      } catch (err) {
        setError(err.message);
      }
    }
  }

  /* delete: Inbox/Sent go to Trash, Trash deletes for good */
  async function deleteEmail(e) {
    try {
      if (e.folder === "trash") {
        if (!window.confirm("Delete this email permanently? This cannot be undone.")) return;
        await api.remove("emails", e.id);
        setEmails((list) => list.filter((x) => x.id !== e.id));
      } else {
        const changes = { folder: "trash", prev_folder: e.folder };
        await api.update("emails", e.id, changes);
        patch(e.id, changes);
      }
      setSelectedId(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function restoreEmail(e) {
    const changes = { folder: e.prev_folder || "inbox", prev_folder: null };
    try {
      await api.update("emails", e.id, changes);
      patch(e.id, changes);
      setSelectedId(null);
    } catch (err) {
      setError(err.message);
    }
  }

  /* compose / reply / forward */
  const openCompose = (init = {}) => {
    setComposeError("");
    setShowSug(false);
    setCompose({ ...emptyCompose, ...init });
  };
  const replyTo = (e) =>
    openCompose({
      to: [e.from_email],
      subject: e.subject?.startsWith("Re:") ? e.subject : `Re: ${e.subject || ""}`,
      body: `\n\n--- On ${formatWhen(e.created_at, true)}, ${e.from_email} wrote ---\n${e.body || ""}`,
    });
  const forward = (e) =>
    openCompose({
      subject: e.subject?.startsWith("Fwd:") ? e.subject : `Fwd: ${e.subject || ""}`,
      body:
        `\n\n---------- Forwarded message ----------\n` +
        `From: ${e.from_email}\nTo: ${e.to_email}\nDate: ${formatWhen(e.created_at, true)}\n` +
        `Subject: ${e.subject || ""}\n\n${e.body || ""}`,
      attachments: e.attachments || [],
    });

  function addRecipient(raw) {
    const addr = raw.trim().replace(/[,;]$/, "");
    if (!addr) return;
    if (!EMAIL_RE.test(addr)) {
      setComposeError(`"${addr}" is not a valid email address.`);
      return;
    }
    setComposeError("");
    setCompose((c) =>
      c.to.some((t) => t.toLowerCase() === addr.toLowerCase())
        ? { ...c, toInput: "" }
        : { ...c, to: [...c.to, addr], toInput: "" }
    );
  }

  /* attach files (e.g. a doctor's prescription) */
  async function handleFiles(event) {
    const picked = Array.from(event.target.files || []);
    event.target.value = ""; // allow picking the same file again later
    if (picked.length === 0) return;

    setComposeError("");
    const current = compose.attachments || [];
    const added = [];

    for (const file of picked) {
      if (current.length + added.length >= MAX_FILES) {
        setComposeError(`You can attach up to ${MAX_FILES} files.`);
        break;
      }
      if (file.size > MAX_FILE_BYTES) {
        setComposeError(`"${file.name}" is larger than ${formatSize(MAX_FILE_BYTES)}.`);
        continue;
      }
      try {
        const data = await readAsDataUrl(file);
        added.push({ name: file.name, type: file.type, size: file.size, data });
      } catch (err) {
        setComposeError(err.message);
      }
    }

    if (added.length) {
      setCompose((c) => ({ ...c, attachments: [...(c.attachments || []), ...added] }));
    }
  }

  const removeAttachment = (index) =>
    setCompose((c) => ({ ...c, attachments: c.attachments.filter((_, i) => i !== index) }));

  async function sendEmail() {
    let to = compose.to;
    const pending = compose.toInput.trim();
    if (pending) {
      if (!EMAIL_RE.test(pending)) return setComposeError(`"${pending}" is not a valid email address.`);
      if (!to.includes(pending)) to = [...to, pending];
    }
    if (to.length === 0) return setComposeError("Add at least one recipient.");

    const subject = compose.subject.trim() || "(no subject)";
    const base = {
      from_email: MY_EMAIL,
      to_email: to.join(", "),
      subject,
      body: compose.body,
      attachments: compose.attachments || [],
    };
    const now = new Date().toISOString();
    const rows = [
      { ...base, owner_email: MY_EMAIL, folder: "sent", is_read: true, created_at: now }, // copy for me
      ...to.map((addr) => ({ ...base, owner_email: addr, folder: "inbox", is_read: false, created_at: now })), // one inbox copy per recipient
    ];

    setSending(true);
    try {
      await Promise.all(rows.map((r) => api.create("emails", r)));
    } catch (err) {
      setSending(false);
      return setComposeError(err.message);
    }
    setSending(false);

    setCompose(null);
    setFolder("sent");
    setSelectedId(null);
    loadEmails();
  }

  const suggestions = useMemo(() => {
    if (!compose) return [];
    const q = compose.toInput.trim().toLowerCase();
    return contacts
      .filter((c) => !compose.to.includes(c.email))
      .filter((c) => !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q))
      .slice(0, 8);
  }, [contacts, compose]);

  const folderBtn = (f) =>
    `w-full flex items-center justify-between px-4 py-2.5 text-sm rounded text-left ${
      folder === f.id ? "bg-blue-50 font-medium" : "text-slate-600 hover:bg-slate-50"
    }`;

  return (
    <div className="relative h-[calc(100vh-9.5rem)] min-h-[480px] flex bg-white text-slate-700 rounded-lg shadow overflow-hidden">
      {/* FOLDERS */}
      <aside className="w-[200px] shrink-0 border-r border-slate-200 p-4 space-y-1">
        <button onClick={() => openCompose()}
                className="w-full mb-3 flex items-center justify-center gap-2 py-2.5 rounded text-white text-sm"
                style={{ background: BLUE }}>
          <Icon d={icons.edit} /> Compose
        </button>
        {FOLDERS.map((f) => (
          <button key={f.id} onClick={() => { setFolder(f.id); setSelectedId(null); }}
                  className={folderBtn(f)} style={folder === f.id ? { color: BLUE } : undefined}>
            <span>{f.label}</span>
            {f.id === "inbox" && unread > 0 && (
              <span className="text-[11px] font-semibold text-white bg-rose-500 rounded-full px-2 py-0.5">{unread}</span>
            )}
          </button>
        ))}
        <p className="pt-4 text-[11px] text-slate-400 break-all">Signed in as {MY_EMAIL}</p>
      </aside>

      {/* LIST */}
      <section className="w-[320px] shrink-0 border-r border-slate-200 flex flex-col">
        <div className="h-[60px] shrink-0 flex items-center gap-2 px-3 border-b border-slate-200">
          <div className="flex-1 flex items-center bg-slate-200 rounded-full px-3 py-1.5">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search emails"
                   className="bg-transparent outline-none text-sm flex-1 min-w-0" />
            <Icon d={icons.search} className="w-4 h-4 text-slate-600" />
          </div>
          <button onClick={loadEmails} aria-label="Refresh" className="text-slate-500 hover:text-slate-700">
            <Icon d={icons.refresh} className="w-5 h-5" />
          </button>
        </div>

        {error && <p className="px-4 py-2 text-xs text-red-600 bg-red-50 break-words">{error}</p>}

        <div className="flex-1 overflow-y-auto">
          {loading && <p className="p-6 text-sm text-slate-400 text-center">Loading…</p>}
          {!loading && shown.length === 0 && (
            <p className="p-6 text-sm text-slate-400 text-center">
              {search ? `No emails match "${search}".` : `${FOLDERS.find((f) => f.id === folder).label} is empty.`}
            </p>
          )}
          {shown.map((e) => {
            const who = folder === "sent" ? `To: ${e.to_email.split(", ").map(nameOf).join(", ")}` : nameOf(e.from_email);
            const isUnread = folder === "inbox" && !e.is_read;
            const hasFiles = (e.attachments || []).length > 0;
            return (
              <button key={e.id} onClick={() => openEmail(e)}
                      className={`w-full text-left px-4 py-3 border-b border-slate-100 ${
                        selectedId === e.id ? "bg-slate-100" : "hover:bg-slate-50"
                      }`}>
                <div className="flex items-center justify-between gap-2">
                  <span className={`truncate text-sm ${isUnread ? "font-semibold text-slate-800" : "text-slate-600"}`}>{who}</span>
                  <span className="shrink-0 flex items-center gap-1.5 text-[11px] text-slate-400">
                    {hasFiles && <Icon d={icons.clip} className="w-3 h-3" />}
                    {formatWhen(e.created_at)}
                  </span>
                </div>
                <p className={`truncate text-sm ${isUnread ? "font-medium text-slate-700" : "text-slate-500"}`}>{e.subject}</p>
                <p className="truncate text-xs text-slate-400">{e.body}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* READING PANE */}
      <main className="flex-1 min-w-0 flex flex-col bg-slate-50">
        {selected ? (
          <>
            <div className="h-[60px] shrink-0 flex items-center gap-2 px-5 bg-white border-b border-slate-200">
              {folder === "trash" ? (
                <button onClick={() => restoreEmail(selected)} className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded border border-slate-300 hover:bg-slate-50">
                  <Icon d={icons.restore} /> Restore
                </button>
              ) : (
                <>
                  <button onClick={() => replyTo(selected)} className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded border border-slate-300 hover:bg-slate-50">
                    <Icon d={icons.reply} /> Reply
                  </button>
                  <button onClick={() => forward(selected)} className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded border border-slate-300 hover:bg-slate-50">
                    <Icon d={icons.forward} /> Forward
                  </button>
                </>
              )}
              <button onClick={() => deleteEmail(selected)} className="ml-auto flex items-center gap-1.5 text-sm px-3 py-1.5 rounded text-rose-600 border border-rose-200 hover:bg-rose-50">
                <Icon d={icons.trash} /> {folder === "trash" ? "Delete forever" : "Delete"}
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <h2 className="text-xl font-semibold text-slate-800 break-words">{selected.subject}</h2>
              <div className="mt-4 flex items-start gap-3">
                <span className="w-10 h-10 shrink-0 rounded-full bg-slate-300 text-white font-semibold flex items-center justify-center">
                  {(nameOf(selected.from_email) || "?")[0].toUpperCase()}
                </span>
                <div className="min-w-0 text-sm">
                  <p className="text-slate-700">
                    <span className="font-medium">{nameOf(selected.from_email)}</span>{" "}
                    <span className="text-slate-400">&lt;{selected.from_email}&gt;</span>
                  </p>
                  <p className="text-xs text-slate-400 break-words">To: {selected.to_email}</p>
                  <p className="text-xs text-slate-400">{formatWhen(selected.created_at, true)}</p>
                </div>
              </div>
              <p className="mt-6 text-sm text-slate-700 whitespace-pre-wrap break-words">{selected.body}</p>

              {/* attachments */}
              {(selected.attachments || []).length > 0 && (
                <div className="mt-6 pt-4 border-t border-slate-200">
                  <p className="text-xs text-slate-500 mb-2">
                    {selected.attachments.length} attachment{selected.attachments.length > 1 ? "s" : ""}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {selected.attachments.map((a, i) => (
                      <div key={`${a.name}-${i}`} className="w-52 bg-white border border-slate-200 rounded-lg overflow-hidden">
                        {a.type?.startsWith("image/") && (
                          <img src={a.data} alt={a.name} className="w-full h-28 object-cover bg-slate-100" />
                        )}
                        <div className="p-2.5 flex items-center gap-2">
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-medium text-slate-700" title={a.name}>{a.name}</span>
                            <span className="block text-[11px] text-slate-400">{formatSize(a.size)}</span>
                          </span>
                          <a href={a.data} download={a.name} aria-label={`Download ${a.name}`}
                             className="shrink-0 p-1.5 rounded border border-slate-300 text-slate-600 hover:bg-slate-50">
                            <Icon d={icons.download} />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-sm text-slate-400">Select an email to read it.</div>
        )}
      </main>

      {/* COMPOSE */}
      {compose && (
        <div className="absolute inset-0 z-30 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-xl flex flex-col max-h-full">
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200">
              <h3 className="font-semibold text-slate-700">New message</h3>
              <button onClick={() => setCompose(null)} aria-label="Close" className="text-slate-400 hover:text-slate-600">
                <Icon d={icons.close} className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-3 overflow-y-auto">
              {/* recipients */}
              <div className="relative">
                <div className="flex flex-wrap items-center gap-1.5 border border-slate-300 rounded px-2 py-1.5 focus-within:border-blue-400">
                  <span className="text-xs text-slate-400 mr-1">To</span>
                  {compose.to.map((addr) => (
                    <span key={addr} className="flex items-center gap-1 bg-blue-50 text-xs rounded-full pl-2.5 pr-1.5 py-1" style={{ color: BLUE }}>
                      {nameOf(addr)}
                      <button type="button" aria-label={`Remove ${addr}`}
                              onClick={() => setCompose((c) => ({ ...c, to: c.to.filter((t) => t !== addr) }))}>
                        <Icon d={icons.close} className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                  <input
                    value={compose.toInput}
                    onChange={(e) => setCompose((c) => ({ ...c, toInput: e.target.value }))}
                    onFocus={() => setShowSug(true)}
                    onBlur={() => { setShowSug(false); if (compose.toInput.trim()) addRecipient(compose.toInput); }}
                    onKeyDown={(e) => {
                      if (["Enter", ",", ";"].includes(e.key)) { e.preventDefault(); addRecipient(compose.toInput); }
                      if (e.key === "Backspace" && !compose.toInput && compose.to.length)
                        setCompose((c) => ({ ...c, to: c.to.slice(0, -1) }));
                    }}
                    placeholder={compose.to.length ? "" : "Name or email (doctors, patients, staff)"}
                    className="flex-1 min-w-[140px] outline-none text-sm py-0.5"
                  />
                </div>
                {showSug && suggestions.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-1 z-10 bg-white border border-slate-200 rounded shadow max-h-52 overflow-y-auto">
                    {suggestions.map((c) => (
                      <button key={c.email} type="button"
                              onMouseDown={(e) => { e.preventDefault(); addRecipient(c.email); }}
                              className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-sm hover:bg-slate-50">
                        <span className="min-w-0">
                          <span className="block truncate text-slate-700">{c.name}</span>
                          <span className="block truncate text-xs text-slate-400">{c.email}</span>
                        </span>
                        <span className="shrink-0 text-[11px] bg-slate-100 text-slate-500 rounded px-2 py-0.5">{c.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <input value={compose.subject} onChange={(e) => setCompose((c) => ({ ...c, subject: e.target.value }))}
                     placeholder="Subject"
                     className="w-full border border-slate-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-400" />
              <textarea value={compose.body} onChange={(e) => setCompose((c) => ({ ...c, body: e.target.value }))}
                        placeholder="Write your message…" rows={8}
                        className="w-full border border-slate-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-400 resize-none" />

              {/* attachments */}
              <div>
                <input ref={fileInputRef} type="file" multiple accept={ACCEPTED}
                       onChange={handleFiles} className="hidden" />
                <button type="button" onClick={() => fileInputRef.current?.click()}
                        className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded border border-slate-300 hover:bg-slate-50">
                  <Icon d={icons.clip} /> Attach file
                </button>
                <p className="mt-1 text-[11px] text-slate-400">
                  Prescriptions, reports or images (PDF, JPG, PNG, Word). Up to {MAX_FILES} files, {formatSize(MAX_FILE_BYTES)} each.
                </p>

                {(compose.attachments || []).length > 0 && (
                  <ul className="mt-2 space-y-1.5">
                    {compose.attachments.map((a, i) => (
                      <li key={`${a.name}-${i}`}
                          className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-sm">
                        <Icon d={icons.clip} className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                        <span className="min-w-0 flex-1 truncate" title={a.name}>{a.name}</span>
                        <span className="shrink-0 text-xs text-slate-400">{formatSize(a.size)}</span>
                        <button type="button" aria-label={`Remove ${a.name}`} onClick={() => removeAttachment(i)}
                                className="shrink-0 text-slate-400 hover:text-rose-500">
                          <Icon d={icons.close} className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {composeError && <p className="text-xs text-red-600 break-words">{composeError}</p>}
            </div>

            <div className="flex items-center gap-2 px-5 py-3 border-t border-slate-200">
              <button onClick={sendEmail} disabled={sending}
                      className="px-5 py-2 rounded text-white text-sm disabled:opacity-60" style={{ background: BLUE }}>
                {sending ? "Sending…" : "Send"}
              </button>
              <button onClick={() => setCompose(null)} className="px-4 py-2 rounded text-sm bg-slate-200 text-slate-600">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}