// The /#/admin console: configuration help, login, or a short "you're in" panel.

import React, { useState } from "react";
import { useContent } from "../content/ContentContext.jsx";
import { navigate } from "../router.jsx";

// A saved on/off switch backed by the content store (shown to every visitor).
// The stored value is "1" when the feature is ON.
function AdminToggle({ k, label, hint, getValue, setValue }) {
  const on = getValue(k, "0") === "1";
  return (
    <label className="coa-setting-toggle">
      <input
        type="checkbox"
        checked={on}
        onChange={(e) => setValue(k, e.target.checked ? "1" : "0")}
      />
      <span className="coa-setting-track" aria-hidden="true">
        <i />
      </span>
      <span className="coa-setting-text">
        <strong>{label}</strong>
        {hint && <em>{hint}</em>}
      </span>
    </label>
  );
}

export default function Admin() {
  const { ready, authReady, isAdmin, signIn, setEditing, getValue, setValue, status } =
    useContent();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  // --- Supabase not configured yet ---
  if (!ready) {
    return (
      <div className="coa-admin-page">
        <div className="coa-admin-card">
          <h1>Admin setup</h1>
          <p className="sub">
            The editable-content backend isn’t connected yet. Create a free Supabase
            project, then add its keys so this site can store your edits.
          </p>
          <div className="coa-admin-note">
            <p>
              1. Create a <code>.env</code> file in the project root with:
            </p>
            <p>
              <code>VITE_SUPABASE_URL=…</code>
              <br />
              <code>VITE_SUPABASE_ANON_KEY=…</code>
            </p>
            <p>
              2. Run the SQL in <code>ADMIN_SETUP.md</code> to create the content table,
              the image bucket and the access rules.
            </p>
            <p>
              3. On your host (Vercel), add the same two variables under Environment
              Variables and redeploy.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --- already logged in ---
  if (isAdmin) {
    return (
      <div className="coa-admin-page">
        <div className="coa-admin-card">
          <h1>You’re signed in</h1>
          <div className="coa-admin-ok">Admin access is active on this browser.</div>
          <p className="coa-admin-note">
            Turn on <strong>Edit mode</strong> and browse the site — click any text to
            rewrite it, or any image to replace it. Changes save instantly and every
            visitor sees them.
          </p>
          <div style={{ height: 18 }} />
          <button
            className="coa-admin-btn"
            onClick={() => {
              setEditing(true);
              navigate("home");
            }}
          >
            Enable Edit mode & open the site
          </button>

          <div className="coa-admin-settings">
            <h2>Site settings</h2>

            <h3 className="coa-settings-sub">Hide whole sections</h3>
            <p className="coa-admin-note">
              Hide a section wherever it appears (home &amp; about pages). A hidden
              section is replaced by a short related message you can edit in place.
            </p>
            <AdminToggle
              k="section.directors.hide"
              label="Hide Directors section"
              hint="Home & About"
              getValue={getValue}
              setValue={setValue}
            />
            <AdminToggle
              k="section.team.hide"
              label="Hide Our Team section"
              hint="Home & About"
              getValue={getValue}
              setValue={setValue}
            />
            <AdminToggle
              k="section.career.hide"
              label="Hide Career section"
              hint="Home — ‘Your place could be here’"
              getValue={getValue}
              setValue={setValue}
            />

            <h3 className="coa-settings-sub">Hide photos only</h3>
            <p className="coa-admin-note">
              Keep the sections, but replace people’s portraits with an initials
              monogram. Names, roles and profiles stay.
            </p>
            <AdminToggle
              k="about.directors.hidePhotos"
              label="Hide Directors’ photos"
              hint="Founders / directors section"
              getValue={getValue}
              setValue={setValue}
            />
            <AdminToggle
              k="about.team.hidePhotos"
              label="Hide team members’ photos"
              hint="Our team section"
              getValue={getValue}
              setValue={setValue}
            />
            {status?.state === "saved" && (
              <div className="coa-admin-ok" style={{ margin: "14px 0 0" }}>
                {status.message || "Saved"}
              </div>
            )}
            {status?.state === "error" && (
              <div className="coa-admin-err" style={{ margin: "14px 0 0" }}>
                {status.message || "Could not save"}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- login form ---
  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const res = await signIn(email.trim(), password);
    setBusy(false);
    if (!res.ok) {
      setErr(res.error || "Could not sign in.");
      return;
    }
    setEditing(true);
    navigate("home");
  };

  return (
    <div className="coa-admin-page">
      <div className="coa-admin-card">
        <h1>Admin login</h1>
        <p className="sub">Sign in to edit the website’s text and images.</p>
        <form onSubmit={onSubmit}>
          {err && <div className="coa-admin-err">{err}</div>}
          <label htmlFor="adm-email">Email</label>
          <input
            id="adm-email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label htmlFor="adm-pass">Password</label>
          <input
            id="adm-pass"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="coa-admin-btn" type="submit" disabled={busy || !authReady}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
