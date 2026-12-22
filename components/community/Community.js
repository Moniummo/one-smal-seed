"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import DiscussionFeed from "./DiscussionFeed.js";
import styles from "./community.module.css";

const url = process.env.NEXT_PUBLIC_COMMUNITY_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_COMMUNITY_SUPABASE_KEY;
let client;

function getClient() {
  if (typeof window === "undefined" || !url || !key) return null;
  client ??= createClient(url, key, { auth: { storageKey: "one-small-seed-community" } });
  return client;
}

export default function Community() {
  const [db, setDb] = useState(null);
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);
  const [directory, setDirectory] = useState([]);
  const [membership, setMembership] = useState([]);
  const [admin, setAdmin] = useState(false);
  const [selected, setSelected] = useState(null);
  const [requests, setRequests] = useState([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [revision, setRevision] = useState(0);
  const [error, setError] = useState("");
  const [loadedFor, setLoadedFor] = useState(undefined);
  const community = directory.find((item) => item.id === selected);
  const owner = Boolean(community && user?.id === community.owner_id);
  const status = membership.find((item) => item.community_id === selected)?.status;
  const member = owner || status === "approved";
  const awaitingLaunch = !user && loadedFor === null && directory.length === 0;

  useEffect(() => {
    const supabase = getClient();
    if (!supabase) {
      setReady(true);
      return;
    }
    setDb(supabase);
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextId = session?.user.id ?? null;
      setUser((previous) => previous?.id === nextId ? previous : session?.user ?? null);
      setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = user?.id ?? null;
  useEffect(() => {
    if (!db || !ready) return;
    let current = true;
    async function load() {
      const empty = { data: [], error: null };
      const [groups, memberships, admins] = await Promise.all([
        db.from("communities").select("id, name, description, owner_id").order("name"),
        userId ? db.from("community_memberships").select("community_id, status").eq("user_id", userId) : empty,
        userId ? db.from("community_admins").select("user_id").eq("user_id", userId) : empty,
      ]);
      if (!current) return;
      if (groups.error || memberships.error || admins.error) {
        setError("The community could not be loaded. Please try again.");
        return;
      }
      setDirectory(groups.data);
      setMembership(memberships.data);
      setAdmin(admins.data.length > 0);
      setLoadedFor(userId);
      setSelected((id) => groups.data.some((group) => group.id === id) ? id : groups.data[0]?.id ?? null);
    }
    load();
    return () => { current = false; };
  }, [db, ready, userId, revision]);

  useEffect(() => {
    if (!owner) return;
    let current = true;
    db.from("community_memberships")
      .select("user_id, display_name, note, status").eq("community_id", selected)
      .order("created_at", { ascending: false }).then(({ data, error: failure }) => {
        if (!current) return;
        if (failure) setError("Membership requests could not be loaded.");
        else setRequests(data.map((row) => ({ ...row, communityId: selected })));
      });
    return () => { current = false; };
  }, [db, owner, selected, revision]);

  async function run(action, message, form) {
    if (busy) return;
    setBusy(true);
    setNotice("");
    setError("");
    try {
      const { error: failure } = await action();
      if (failure) throw failure;
      if (message) setNotice(message);
      form?.reset();
      setRevision((value) => value + 1);
    } catch {
      setError("That action could not be completed. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  function submit(event, action, message) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    run(() => action(values), message, form);
  }

  return <>
    <header className={styles.hero}>
      <div className={styles.wrap}>
        <p className={styles.kicker}>One Small Seed</p>
        <h1>Community</h1>
        <p>Ask a question, share what you’re learning, and grow alongside other members.</p>
      </div>
    </header>
    <section className={styles.wrap + " " + styles.workspace}>
      {error && <div className={styles.alert} role="alert">{error} <button type="button" onClick={() => { setError(""); setRevision((value) => value + 1); }}>Retry loading</button></div>}
      {notice && <p className={styles.notice} role="status">{notice}</p>}
      {!ready && <p role="status">Loading community…</p>}
      {!url || !key ? <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <h2>Communities</h2>
          <nav aria-label="Communities"><a href="#example-forum">Example Forum</a></nav>
        </aside>
        <div className={styles.main}>
          <section id="example-forum" className={styles.card}>
            <div className={styles.groupHeading}><h2>Example Forum</h2><span>Preview</span></div>
            <p>A sample community for exploring how discussions and replies will look.</p>
            <p>Sign-in, join requests, and posting will be available once the community database is connected.</p>
          </section>
          <section className={styles.feed} aria-label="Example discussions">
            <h2>Discussions</h2>
            <article className={styles.card}>
              <div className={styles.byline}><span className={styles.avatar} aria-hidden="true">A</span><strong>Community admin</strong></div>
              <h3>Welcome to Example Forum</h3>
              <p>What’s one small step you’re working on this week?</p>
              <details>
                <summary>View example reply</summary>
                <div className={styles.reply}><strong>Example member</strong><p>I’m setting aside time this weekend to look at what I spent this month.</p></div>
              </details>
            </article>
          </section>
        </div>
      </div> : null}
      {ready && db && <>
        <div className={styles.account}>
          {user ? <>
            <span>Signed in as <strong>{user.email}</strong></span>
            <button type="button" disabled={busy} onClick={() => run(() => db.auth.signOut(), "Signed out.")}>Sign out</button>
          </> : loadedFor === null && <div>
            {awaitingLaunch && <>
              <h2>One Small Seed discussions</h2>
              <p>Member sign-in is coming soon. Once the community opens, you can request access to join private discussions.</p>
            </>}
            <details open={!awaitingLaunch}>
              <summary>{awaitingLaunch ? "Organizer sign-in" : "Sign in by email"}</summary>
              <form className={styles.signin} onSubmit={(event) => submit(event, ({ email }) => db.auth.signInWithOtp({
                email: email.trim(), options: { emailRedirectTo: window.location.origin + "/community" },
              }), "Check your email for your sign-in link.")}>
                <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
                <button disabled={busy}>Send sign-in link</button>
              </form>
            </details>
          </div>}
        </div>
        {loadedFor !== userId && !error && <p role="status">Loading communities…</p>}
        {loadedFor === userId && !awaitingLaunch && <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <h2>Communities</h2>
            {directory.length === 0 && <p>No communities have been created yet.</p>}
            <nav aria-label="Communities">
              {directory.map((item) => <button key={item.id} aria-current={item.id === selected ? "true" : undefined} onClick={() => setSelected(item.id)}>{item.name}</button>)}
            </nav>
            {admin && <details className={styles.card}>
              <summary>Create a community</summary>
              <form onSubmit={(event) => submit(event, ({ name, description }) => db.from("communities").insert({ name: name.trim(), description: description.trim() }), "Community created.")}>
                <label>Name<input name="name" required minLength={3} maxLength={80} /></label>
                <label>Description<textarea name="description" required minLength={10} maxLength={500} rows={3} /></label>
                <button disabled={busy}>Create community</button>
              </form>
            </details>}
          </aside>
          <div className={styles.main}>
            {community ? <>
              <section className={styles.card}>
                <div className={styles.groupHeading}><h2>{community.name}</h2><span>Private discussions</span></div>
                <p className={styles.prose}>{community.description}</p>
                {!user && <p>Sign in with your email to request membership.</p>}
                {user && !member && status === "pending" && <>
                  <p role="status">Your request is awaiting admin approval.</p>
                  <button type="button" className={styles.secondary} onClick={() => setRevision((value) => value + 1)}>Check for a decision</button>
                </>}
                {user && !member && status === "declined" && <p>Your membership request was declined.</p>}
                {user && !owner && !status && <form onSubmit={(event) => submit(event, ({ display_name, note }) => db.from("community_memberships").insert({ community_id: selected, display_name: display_name.trim(), note: note.trim() }), "Request sent to the community admin.")}>
                  <label>Display name<input name="display_name" required minLength={2} maxLength={60} autoComplete="name" /></label>
                  <label>Message to the admin (optional)<textarea name="note" maxLength={500} rows={3} placeholder="Tell the admin why you’d like to join." /></label>
                  <button disabled={busy}>Request to join</button>
                </form>}
              </section>
              {owner && <section className={styles.card}>
                <h3>Membership requests</h3>
                {!requests.some((item) => item.communityId === selected) && <p>No membership requests yet.</p>}
                {requests.filter((item) => item.communityId === selected).map((item) => <div className={styles.request} key={item.user_id}>
                  <strong>{item.display_name}</strong> <span className={styles.badge}>{item.status}</span>
                  {item.note && <p className={styles.prose}>{item.note}</p>}
                  <div className={styles.actions}>
                    {item.status !== "approved" && <button disabled={busy} onClick={() => run(() => db.from("community_memberships").update({ status: "approved" }).eq("community_id", selected).eq("user_id", item.user_id).select("user_id").single(), "Membership approved.")}>Approve</button>}
                    {item.status !== "declined" && <button className={styles.secondary} disabled={busy} onClick={() => run(() => db.from("community_memberships").update({ status: "declined" }).eq("community_id", selected).eq("user_id", item.user_id).select("user_id").single(), item.status === "approved" ? "Membership removed." : "Request declined.")}>{item.status === "approved" ? "Remove access" : "Decline"}</button>}
                  </div>
                </div>)}
              </section>}
              {member && <DiscussionFeed key={selected + userId} db={db} community={selected} owner={owner} userId={userId} />}
            </> : <div className={styles.card}><h2>Find your community</h2><p>When a community is available, select it to learn more or ask to join.</p></div>}
          </div>
        </div>}
      </>}
    </section>
  </>;
}
