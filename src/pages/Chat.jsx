import { useEffect, useRef, useState } from "react";
import { askAI } from "../Services/aiServer";

const BLUE = "#2f7cff";

/* ---------- icons ---------- */
const Icon = ({ d, className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);
const icons = {
  plus: "M12 5v14M5 12h14",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  video: "M23 7l-7 5 7 5V7zM1 5h15v14H1z",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
  clip: "M21.4 11l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  edit: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",
  sparkle: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z",
};

/* ---------- starting data ---------- */
const person = (id, name, role, unread, status, extra) => ({
  id, kind: "direct", name, role, unread, status, ...extra,
});

const startChats = [
  { id: "ai", kind: "ai", name: "AI Assistant", role: "Ask me any question", unread: 0, status: "online" },
  ...["#General", "#Video Responsive Survey", "#500rs", "#warehouse"].map((n, i) => ({
    id: `g${i}`, kind: "group", name: n, role: "Group chat", unread: 0, status: "online",
  })),
  person(1, "Dr.Ebrahim", "Cardiologist", 1, "online", { username: "Bashir Hussain Ebrahim", dob: "12th May", email: "Ebrahmi@gmail.com", phone: "770-889-1122" }),
  person(2, "Dr. Naderi", "Neurologist", 18, "online", { username: "Sharara Naderi", dob: "23rd Feb", email: "Sharara@gmail.com", phone: "770-889-3344" }),
  person(3, "Dr. Ahmadi", "Dentist", 0, "away", { username: "Fazila Ahmadi", dob: "21st Jan", email: "Fazila@gmail.com", phone: "770-889-5566" }),
  person(4, "Dr.AliZada", "Gynecologist", 108, "online", { username: "HajarAliZada", dob: "3rd March", email: "Hajar@gmail.com", phone: "770-889-6484" }),
];

const startMessages = {
  ai: [{ id: 1, from: "them", text: "Hello! I'm your hospital assistant. Ask me anything.", time: "9:00 am" }],
  1: [{ id: 1, from: "them", text: "Hello, are you free for a quick call today?", time: "9:10 am" }],
  2: [{ id: 1, from: "them", text: "The lab reports are ready for review.", time: "8:02 am" }],
  3: [{ id: 1, from: "them", text: "Thanks for the update.", time: "7:45 am" }],
  4: [
    { id: 1, from: "me", text: "Hello. What can I do for you?", time: "8:30 am" },
    { id: 2, from: "them", text: "I'm just looking around.\nWill you tell me something about yourself?", time: "8:35 am" },
    { id: 3, from: "them", text: "Are you there? That time!", time: "8:40 am" },
  ],
};

const startFiles = [
  { id: 1, name: "AHA Selfcare Mobile Applic...", by: "Loren Gatlin", date: "May 31st at 6:53 PM", mine: false },
  { id: 2, name: "Patient Intake Form.pdf", by: "Admin", date: "Jun 2nd at 11:20 AM", mine: true },
];

const now = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).toLowerCase();

/* ---------- small pieces ---------- */
const Avatar = ({ chat, size = "w-7 h-7", text = "text-xs" }) => (
  <div className={`relative shrink-0 ${size}`}>
    <div
      className={`${size} ${text} rounded-full text-white font-semibold flex items-center justify-center overflow-hidden`}
      style={{ background: chat.kind === "ai" ? "#7c3aed" : chat.kind === "group" ? BLUE : "#94a3b8" }}
    >
      {chat.photo ? (
        <img src={chat.photo} alt="" className="w-full h-full object-cover" />
      ) : chat.kind === "ai" ? (
        <Icon d={icons.sparkle} className="w-4 h-4" />
      ) : chat.kind === "group" ? (
        "#"
      ) : (
        chat.name[0]
      )}
    </div>
    {chat.kind !== "group" && (
      <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
        chat.status === "online" ? "bg-green-500" : "bg-orange-400"
      }`} />
    )}
  </div>
);

const Bubble = ({ m }) => {
  const mine = m.from === "me";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[65%] px-4 py-2.5 rounded-xl text-sm text-slate-600 ${
        mine ? "bg-slate-200" : "bg-white border border-slate-200"
      }`}>
        {m.file && (
          m.file.isImage ? (
            <img src={m.file.url} alt={m.file.name} className="rounded max-h-48 mb-1" />
          ) : (
            <a href={m.file.url} download={m.file.name} className="underline text-blue-600 break-all">
              📎 {m.file.name}
            </a>
          )
        )}
        {m.text && <p className="whitespace-pre-wrap">{m.text}</p>}
        <p className="text-[11px] text-slate-400 text-right mt-1">{m.time}</p>
      </div>
    </div>
  );
};

/* ---------- page ---------- */
export default function Chat() {
  const [chats, setChats] = useState(startChats);
  const [activeId, setActiveId] = useState("ai");
  const [store, setStore] = useState(startMessages);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [typingId, setTypingId] = useState(null);
  const [error, setError] = useState("");
  const [rightTab, setRightTab] = useState("profile");
  const [fileTab, setFileTab] = useState("all");
  const [fileList, setFileList] = useState(startFiles);
  const [adding, setAdding] = useState(null); 
  const [newName, setNewName] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [muted, setMuted] = useState([]);
  const [call, setCall] = useState(null); 
  const [callLog, setCallLog] = useState([]);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({});
  const endRef = useRef(null);
  const fileInputRef = useRef(null);
  const photoInputRef = useRef(null);

  const active = chats.find((c) => c.id === activeId);
  const messages = store[activeId] || [];
  const shown = search
    ? messages.filter((m) => (m.text || "").toLowerCase().includes(search.toLowerCase()))
    : messages;
  const typing = typingId === activeId;
  const isMuted = muted.includes(activeId);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, typing, activeId]);

  const push = (id, msg) =>
    setStore((s) => ({ ...s, [id]: [...(s[id] || []), msg] }));

  function openChat(id) {
    setActiveId(id);
    setSearch("");
    setError("");
    setMenuOpen(false);
    setEditing(false);
    setChats((cs) => cs.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  }

  /* + buttons: add a group or a direct chat */
  function addChat(e, kind) {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    const id = `${kind}-${Date.now()}`;
    const chat =
      kind === "group"
        ? { id, kind, name: name.startsWith("#") ? name : `#${name}`, role: "Group chat", unread: 0, status: "online" }
        : { id, kind, name, role: "Staff", unread: 0, status: "online",
            username: `@${name.toLowerCase().replace(/\s+/g, "_")}`, dob: "-", email: "-", phone: "-" };
    setChats((cs) => [...cs, chat]);
    setStore((s) => ({ ...s, [id]: [] }));
    setAdding(null);
    setNewName("");
    openChat(id);
  }

  const addForm = (kind) =>
    adding === kind && (
      <form onSubmit={(e) => addChat(e, kind)} className="px-6 pb-2 flex gap-2">
        <input
          autoFocus
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder={kind === "group" ? "Group name" : "Person's name"}
          className="flex-1 min-w-0 border border-slate-300 rounded px-2 py-1 text-xs outline-none focus:border-blue-400"
        />
        <button className="text-xs text-white px-2 rounded" style={{ background: BLUE }}>Add</button>
      </form>
    );

  const toggleAdd = (kind) => {
    setAdding(adding === kind ? null : kind);
    setNewName("");
  };

  /* send a message: doctors answer through their AI assistant */
  async function handleSend(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || typingId) return;
    const id = activeId;
    const mine = { id: Date.now(), from: "me", text, time: now() };
    setInput("");
    setError("");
    push(id, mine);

    if (active.kind === "group") return; // groups don't get AI replies

    const system =
      active.kind === "ai"
        ? undefined
        : `You are the AI assistant of ${active.name}, a ${active.role} at NewLife Hospital. ${active.name} is busy, so you chat with the patient on their behalf.
- In your first reply, introduce yourself as ${active.name}'s assistant.
- Chat like a caring human assistant: ask one or two follow-up questions at a time (what the problem is, how long, how serious), and remember everything the person tells you.
- Help with appointments, preparing for the visit, and general information, and say you will pass the details to ${active.name}.
- Never diagnose or prescribe medicine.
- If it sounds like an emergency, tell them to call emergency services or go to the nearest hospital immediately.
- Keep replies short, warm and natural.`;

    setTypingId(id);
    try {
      const all = [...(store[id] || []), mine]
        .filter((m) => m.text)
        .map((m) => ({
          role: m.from === "me" ? "user" : "assistant",
          content: m.text,
        }));
      const history = all.slice(all.findIndex((m) => m.role === "user")); // must start with a user message
      const reply = await askAI(history, system);
      push(id, { id: Date.now() + 1, from: "them", text: reply, time: now() });
    } catch {
      setError("Could not reach the AI. Make sure the server is running: node --env-file=.env src/server.js");
    } finally {
      setTypingId(null);
    }
  }

  /* attach a file */
  function handleAttach(e) {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    push(activeId, {
      id: Date.now(), from: "me", text: "", time: now(),
      file: { name: file.name, url, isImage: file.type.startsWith("image/") },
    });
    setFileList((l) => [
      { id: Date.now(), name: file.name, by: "You", date: `Today at ${now()}`, mine: true },
      ...l,
    ]);
    e.target.value = "";
  }

  /* edit profile */
  function startEdit() {
    const { name, role, username, dob, email, phone, photo } = active;
    setDraft({ name, role, username, dob, email, phone, photo });
    setEditing(true);
  }
  function handlePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    setDraft((d) => ({ ...d, photo: URL.createObjectURL(file) }));
    e.target.value = "";
  }
  function saveEdit() {
    setChats((cs) => cs.map((c) => (c.id === activeId ? { ...c, ...draft } : c)));
    setEditing(false);
  }

  /* header buttons */
  const startCall = (type) => setCall({ type, name: active.name });
  function endCall() {
    setCallLog((l) => [{ id: Date.now(), ...call, time: now() }, ...l]);
    setCall(null);
  }
  const toggleMute = () => {
    setMuted((m) => (m.includes(activeId) ? m.filter((x) => x !== activeId) : [...m, activeId]));
    setMenuOpen(false);
  };
  const clearChat = () => {
    setStore((s) => ({ ...s, [activeId]: [] }));
    setMenuOpen(false);
  };

  const direct = chats.filter((c) => c.kind === "ai" || c.kind === "direct");
  const groupList = chats.filter((c) => c.kind === "group");
  const rowClass = (id) =>
    `w-full flex items-center gap-3 px-6 py-3 text-sm text-left ${activeId === id ? "bg-slate-100" : "hover:bg-slate-50"}`;

  const profilePhoto = editing ? draft.photo : active.photo;

  return (
    <div className="relative h-[calc(100vh-9.5rem)] min-h-[480px] flex bg-white text-slate-700 rounded-lg shadow overflow-hidden">
      {/* LEFT */}
      <aside className="w-[240px] shrink-0 border-r border-slate-200 overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-5 pb-2 text-sm font-semibold">
          Chat Groups
          <button onClick={() => toggleAdd("group")} aria-label="Add group" style={{ color: BLUE }}>
            <Icon d={icons.plus} className="w-4 h-4" />
          </button>
        </div>
        {addForm("group")}
        {groupList.map((g) => (
          <button key={g.id} onClick={() => openChat(g.id)} className={rowClass(g.id)}
                  style={{ color: activeId === g.id ? BLUE : "#64748b" }}>
            <span className="truncate">{g.name}</span>
          </button>
        ))}

        <div className="flex items-center justify-between px-6 pt-5 pb-2 text-sm font-semibold">
          Direct Chats
          <button onClick={() => toggleAdd("direct")} aria-label="Add direct chat" style={{ color: BLUE }}>
            <Icon d={icons.plus} className="w-4 h-4" />
          </button>
        </div>
        {addForm("direct")}
        {direct.map((c) => (
          <button key={c.id} onClick={() => openChat(c.id)} className={rowClass(c.id)}
                  style={{ color: activeId === c.id ? BLUE : "#64748b" }}>
            <Avatar chat={c} />
            <span className="flex-1 truncate">{c.name}</span>
            {c.unread > 0 && (
              <span className="text-[11px] font-semibold text-white bg-rose-500 rounded-full px-2 py-0.5">{c.unread}</span>
            )}
          </button>
        ))}
      </aside>

      {/* CENTER */}
      <main className="flex-1 flex flex-col min-w-0">
        <div className="h-[60px] shrink-0 flex items-center justify-between px-4 border-b border-slate-200">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar chat={active} size="w-9 h-9" text="text-sm" />
            <div className="leading-tight min-w-0">
              <p className="text-sm font-medium uppercase text-slate-600 truncate">
                {active.name}
                {typing && <span className="ml-2 italic font-normal normal-case" style={{ color: BLUE }}>typing…</span>}
              </p>
              <p className="text-xs text-slate-400">
                {active.kind === "group" ? "Group chat" : active.status === "online" ? "Online" : "Away"}
                {isMuted && " · Muted"}
              </p>
            </div>
          </div>

          <div className="relative flex items-center gap-4 shrink-0" style={{ color: BLUE }}>
            <div className="flex items-center bg-slate-200 rounded-full px-4 py-1.5 w-52">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search messages"
                className="bg-transparent outline-none text-sm text-slate-600 flex-1 min-w-0"
              />
              <Icon d={icons.search} className="w-4 h-4 text-slate-700" />
            </div>
            <button onClick={() => startCall("Voice")} aria-label="Voice call"><Icon d={icons.phone} /></button>
            <button onClick={() => startCall("Video")} aria-label="Video call"><Icon d={icons.video} /></button>
            <button onClick={() => setMenuOpen((o) => !o)} aria-label="Chat settings"><Icon d={icons.gear} /></button>

            {menuOpen && (
              <>
                <button className="fixed inset-0 z-10 cursor-default" onClick={() => setMenuOpen(false)} aria-label="Close menu" />
                <div className="absolute right-0 top-9 z-20 w-44 bg-white border border-slate-200 rounded shadow text-sm text-slate-600">
                  <button onClick={toggleMute} className="w-full text-left px-4 py-2 hover:bg-slate-50">
                    {isMuted ? "Unmute chat" : "Mute chat"}
                  </button>
                  <button onClick={clearChat} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-rose-500">
                    Clear messages
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-slate-100 px-6 py-5 space-y-4">
          {shown.length > 0 && (
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="flex-1 border-t border-slate-300" /> Today <span className="flex-1 border-t border-slate-300" />
            </div>
          )}
          {shown.map((m) => <Bubble key={m.id} m={m} />)}
          {messages.length === 0 && <p className="text-center text-sm text-slate-400 pt-10">No messages yet. Say hello below.</p>}
          {search && messages.length > 0 && shown.length === 0 && (
            <p className="text-center text-sm text-slate-400">No messages match "{search}".</p>
          )}
          {typing && (
            <div className="flex">
              <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex gap-1">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {error && <p className="shrink-0 px-4 py-1.5 text-xs text-red-600 bg-red-50">{error}</p>}

        <form onSubmit={handleSend} className="shrink-0 flex items-center gap-3 px-4 py-3 border-t border-slate-200 bg-white">
          <input ref={fileInputRef} type="file" className="hidden" onChange={handleAttach} />
          <button type="button" aria-label="Attach file" onClick={() => fileInputRef.current.click()}
                  className="text-slate-400 hover:text-slate-600"><Icon d={icons.clip} /></button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={active.kind === "ai" ? "Ask the AI assistant…" : "Type message..."}
            className="flex-1 border border-slate-300 rounded px-3 py-2 text-sm outline-none focus:border-blue-400"
          />
          <button type="submit" aria-label="Send message" disabled={!!typingId}
                  className="w-14 h-10 flex items-center justify-center text-white rounded disabled:opacity-60"
                  style={{ background: BLUE }}>
            <Icon d={icons.send} className="w-4 h-4" />
          </button>
        </form>
      </main>

      {/* RIGHT */}
      <aside className="w-[260px] shrink-0 border-l border-slate-200 flex flex-col">
        <div className="h-[60px] shrink-0 flex text-sm border-b border-slate-200">
          {[["calls", "Calls"], ["profile", "Profile"]].map(([k, label]) => (
            <button key={k} onClick={() => setRightTab(k)}
                    className="flex-1 border-b-2"
                    style={rightTab === k ? { color: BLUE, borderColor: BLUE } : { color: "#64748b", borderColor: "transparent" }}>
              {label}
            </button>
          ))}
        </div>

        {rightTab === "calls" ? (
          <div className="flex-1 overflow-y-auto p-4">
            {callLog.length === 0 ? (
              <p className="text-sm text-slate-400 text-center mt-10">No calls yet. Use the phone or video button in the chat header.</p>
            ) : (
              callLog.map((c) => (
                <div key={c.id} className="flex items-center gap-3 py-3 border-b border-slate-100 text-sm">
                  <span className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center" style={{ color: BLUE }}>
                    <Icon d={c.type === "Video" ? icons.video : icons.phone} className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-slate-700">{c.name}</p>
                    <p className="text-xs text-slate-400">{c.type} call at {c.time}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-5 text-center relative">
              {active.kind === "direct" && !editing && (
                <button onClick={startEdit} aria-label="Edit profile"
                        className="absolute right-4 top-4 w-9 h-9 rounded-full text-white flex items-center justify-center"
                        style={{ background: BLUE }}>
                  <Icon d={icons.edit} className="w-4 h-4" />
                </button>
              )}
              <input ref={photoInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhoto} />

              <div
                onClick={editing ? () => photoInputRef.current.click() : undefined}
                className={`relative mx-auto mt-4 w-20 h-20 rounded-full overflow-hidden flex items-center justify-center text-3xl text-white ${editing ? "cursor-pointer" : ""}`}
                style={{ background: active.kind === "ai" ? "#7c3aed" : "#cbd5e1" }}
              >
                {profilePhoto ? (
                  <img src={profilePhoto} alt="" className="w-full h-full object-cover" />
                ) : active.kind === "ai" ? (
                  <Icon d={icons.sparkle} className="w-8 h-8" />
                ) : active.kind === "group" ? (
                  "#"
                ) : (
                  active.name[0]
                )}
                {editing && (
                  <span className="absolute inset-0 bg-black/40 text-xs flex items-center justify-center">Change</span>
                )}
              </div>

              {editing ? (
                <div className="mt-4 text-left text-xs space-y-2">
                  {[["name", "Name"], ["role", "Role"], ["username", "Username"], ["dob", "DOB"], ["email", "Email"], ["phone", "Phone"]].map(([k, label]) => (
                    <label key={k} className="block text-slate-500">
                      {label}
                      <input
                        value={draft[k] || ""}
                        onChange={(e) => setDraft((d) => ({ ...d, [k]: e.target.value }))}
                        className="mt-1 w-full border border-slate-300 rounded px-2 py-1 text-slate-700 outline-none focus:border-blue-400"
                      />
                    </label>
                  ))}
                  <div className="flex gap-2 pt-2">
                    <button onClick={saveEdit} className="flex-1 py-1.5 rounded text-white" style={{ background: BLUE }}>Save</button>
                    <button onClick={() => setEditing(false)} className="flex-1 py-1.5 rounded bg-slate-200 text-slate-600">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="mt-3 text-xl font-semibold text-slate-700">{active.name}</h3>
                  <p className="text-xs text-slate-500">{active.role}</p>
                  {active.kind === "direct" && (
                    <dl className="mt-6 text-left text-xs space-y-3 text-slate-500">
                      {[["Username:", active.username], ["DOB:", active.dob], ["Email:", active.email], ["Phone:", active.phone]].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-2">
                          <dt>{k}</dt><dd className="text-slate-700 text-right break-all">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </>
              )}
            </div>

            <div className="shrink-0 flex text-sm font-medium border-t border-slate-200">
              {[["all", "All Files"], ["mine", "My Files"]].map(([k, label]) => (
                <button key={k} onClick={() => setFileTab(k)}
                        className={`flex-1 py-3 ${fileTab === k ? "text-white" : "text-slate-600 bg-slate-50"}`}
                        style={fileTab === k ? { background: BLUE } : undefined}>
                  {label}
                </button>
              ))}
            </div>
            <div className="shrink-0 p-3 space-y-3 max-h-28 overflow-y-auto">
              {fileList.filter((f) => fileTab === "all" || f.mine).map((f) => (
                <div key={f.id} className="flex gap-3 items-start text-xs">
                  <span className="w-9 h-9 shrink-0 border border-slate-200 rounded flex items-center justify-center text-slate-400">
                    <Icon d={icons.file} className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-slate-700">{f.name}</p>
                    <p className="text-slate-400"><u style={{ color: BLUE }}>{f.by}</u> {f.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </aside>

      {/* CALL SCREEN */}
      {call && (
        <div className="absolute inset-0 z-30 bg-slate-900/60 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg w-72 p-6 text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-slate-300 text-white text-3xl flex items-center justify-center">
              {active.kind === "group" ? "#" : active.name[0]}
            </div>
            <p className="mt-3 font-semibold text-slate-700">{call.name}</p>
            <p className="text-sm text-slate-400">{call.type} calling…</p>
            <button onClick={endCall} className="mt-5 w-full py-2 rounded text-white bg-rose-500">End call</button>
          </div>
        </div>
      )}
    </div>
  );
}