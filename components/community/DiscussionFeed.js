"use client";

import { useEffect, useState } from "react";
import styles from "./community.module.css";

const PAGE = 20;
const fields = "id, author_id, author_name, title, body, created_at";
const displayTime = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

function Composer({ title, body = "", label, save, cancel }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault();
    if (saving) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const contents = values.get("body").trim();
    const heading = values.get("title")?.trim();
    if (!contents || (title !== undefined && heading.length < 3)) {
      setError("Enter a message and, for a discussion, a title of at least three characters.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await save({ body: contents, ...(heading !== undefined && { title: heading }) });
      form.reset();
    } catch {
      setError("Couldn’t save your message. Your text is still here. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return <form onSubmit={submit}>
    {title !== undefined && <label>Title<input name="title" defaultValue={title} maxLength={140} minLength={3} required placeholder="Give your discussion a clear title" /></label>}
    <label>{title === undefined ? "Reply" : "Message"}
      <textarea name="body" defaultValue={body} required maxLength={8000} rows={title === undefined ? 4 : 6}
        placeholder={title === undefined ? "Write a thoughtful reply…" : "What would you like to share or ask?"} />
    </label>
    <div className={styles.actions}>
      <button disabled={saving}>{saving ? "Saving…" : label}</button>
      {cancel && <button type="button" className={styles.secondary} onClick={cancel} disabled={saving}>Cancel</button>}
    </div>
    {error && <p role="alert" className={styles.alert}>{error}</p>}
  </form>;
}

function Entry({ db, entry, owner, userId, refresh, children }) {
  const [editing, setEditing] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const mine = entry.author_id === userId;

  async function edit(values) {
    const { error: failure } = await db.from("community_entries").update(values).eq("id", entry.id).select("id").single();
    if (failure) throw failure;
    setEditing(false);
    refresh();
  }

  async function remove() {
    if (deleting) return;
    setDeleting(true);
    setError("");
    try {
      const { error: failure } = await db.from("community_entries").delete().eq("id", entry.id).select("id").single();
      if (failure) throw failure;
      refresh();
    } catch {
      setError("Couldn’t remove the message. Try again.");
    } finally {
      setDeleting(false);
      setConfirm(false);
    }
  }

  return <>
    <div className={styles.byline}>
      <span className={styles.avatar} aria-hidden="true">{entry.author_name.slice(0, 1).toUpperCase()}</span>
      <strong>{entry.author_name}</strong>
      <time dateTime={entry.created_at}>{displayTime.format(new Date(entry.created_at))}</time>
    </div>
    {editing ? <Composer title={entry.title ?? undefined} body={entry.body} label="Save changes" save={edit} cancel={() => setEditing(false)} /> : <>
      {entry.title && <h3>{entry.title}</h3>}
      <p className={styles.prose}>{entry.body}</p>
      {(mine || owner) && <div className={styles.actions}>
        {mine && <button type="button" className={styles.secondary} onClick={() => setEditing(true)}>Edit</button>}
        <button type="button" className={styles.secondary} onClick={() => setConfirm(true)}>Delete</button>
      </div>}
    </>}
    {confirm && <div className={styles.alert}>
      <p>{entry.title ? "Delete this discussion and all its replies?" : "Delete this reply?"}</p>
      <div className={styles.actions}>
        <button type="button" onClick={remove} disabled={deleting}>Confirm delete</button>
        <button type="button" className={styles.secondary} disabled={deleting} onClick={() => setConfirm(false)}>Cancel</button>
      </div>
    </div>}
    {error && <p role="alert" className={styles.alert}>{error}</p>}
    {children}
  </>;
}

function useEntries(db, community, thread = null) {
  const [items, setItems] = useState([]);
  const [limit, setLimit] = useState(PAGE);
  const [revision, setRevision] = useState(0);
  const [pending, setPending] = useState(true);
  const [more, setMore] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    let current = true;
    async function fetchEntries() {
      setPending(true);
      setError(false);
      const query = db.from("community_entries").select(fields).eq("community_id", community);
      const { data, error: failure } = await (thread ? query.eq("parent_id", thread) : query.is("parent_id", null))
        .order("created_at", { ascending: Boolean(thread) }).order("id", { ascending: Boolean(thread) }).limit(limit + 1);
      if (!current) return;
      if (failure) setError(true);
      else {
        setItems(data.slice(0, limit));
        setMore(data.length > limit);
      }
      setPending(false);
    }
    fetchEntries();
    return () => { current = false; };
  }, [db, community, thread, limit, revision]);
  return { items, pending, more, error, loadMore: () => setLimit((value) => value + PAGE), refresh: () => setRevision((value) => value + 1) };
}

function ListControls({ list, label }) {
  return <>
    {list.pending && <p role="status">Loading {label}…</p>}
    {list.error && <div className={styles.alert} role="alert">Couldn’t load {label}. <button type="button" onClick={list.refresh}>Try again</button></div>}
    {list.more && <button type="button" className={styles.secondary} onClick={list.loadMore} disabled={list.pending}>Load more {label}</button>}
  </>;
}

function Replies({ db, community, thread, owner, userId }) {
  const list = useEntries(db, community, thread);
  async function reply(values) {
    const { error } = await db.from("community_entries").insert({ ...values, community_id: community, parent_id: thread });
    if (error) throw error;
    list.refresh();
  }
  return <section className={styles.thread} aria-label="Replies">
    {!list.pending && !list.error && list.items.length === 0 && <p>No replies yet.</p>}
    {list.items.map((entry) => <div className={styles.reply} key={entry.id}>
      <Entry db={db} entry={entry} owner={owner} userId={userId} refresh={list.refresh} />
    </div>)}
    <ListControls list={list} label="replies" />
    <Composer label="Post reply" save={reply} />
  </section>;
}

function Discussion({ db, community, entry, owner, userId, refresh }) {
  const [opened, setOpened] = useState(false);
  return <article className={styles.card}>
    <Entry db={db} entry={entry} owner={owner} userId={userId} refresh={refresh}>
      <details onToggle={(event) => { if (event.currentTarget.open) setOpened(true); }}>
        <summary>View and reply</summary>
        {opened && <Replies db={db} community={community} thread={entry.id} owner={owner} userId={userId} />}
      </details>
    </Entry>
  </article>;
}

export default function DiscussionFeed({ db, community, owner, userId }) {
  const list = useEntries(db, community);
  async function post(values) {
    const { error } = await db.from("community_entries").insert({ ...values, community_id: community });
    if (error) throw error;
    list.refresh();
  }
  return <section className={styles.feed} aria-label="Community discussions">
    <div className={styles.card}>
      <h3>Start a discussion</h3>
      <Composer title="" label="Publish discussion" save={post} />
    </div>
    <div className={styles.groupHeading}><h2>Discussions</h2><button type="button" className={styles.secondary} onClick={list.refresh} disabled={list.pending}>Refresh</button></div>
    {!list.pending && !list.error && list.items.length === 0 && <p>No discussions yet. Start the conversation above.</p>}
    {list.items.map((entry) => <Discussion key={entry.id} db={db} community={community} entry={entry} owner={owner} userId={userId} refresh={list.refresh} />)}
    <ListControls list={list} label="discussions" />
  </section>;
}
