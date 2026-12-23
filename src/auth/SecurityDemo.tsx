import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ApiError, request, logout } from "./api";
import "./security.css";
type Membership = { id: number; name: string; role: "ADMIN" | "MEMBER" };
type Profile = { email: string; memberships: Membership[]; expiresAt: number };
type Project = {
  id: number;
  name: string;
  description: string;
  status: string;
};
const unavailable = "Demo server unavailable. Please try again.";
function failure(error: unknown) {
  if (error instanceof ApiError) {
    if (error.status === 403)
      return "Access denied. Check your permissions or sign in again.";
    if (error.status === 404) return "That resource is unavailable.";
    if (error.status === 500)
      return "Unexpected server error. Please try again.";
  }
  return unavailable;
}
function projects(id: number) {
  return "/tenants/" + id + "/projects";
}
export default function SecurityDemo() {
  const [profile, setProfile] = useState<Profile>();
  const [items, setItems] = useState<Project[]>([]);
  const [message, setMessage] = useState("Checking your session…");
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();
  const heading = useRef<HTMLHeadingElement>(null);
  const tenant = profile?.memberships[0];
  useEffect(() => {
    document.title = "Security demo | TechBuddy Labs";
    heading.current?.focus();
    let active = true;

    async function load() {
      try {
        const user = await request<Profile>("/auth/me");
        const membership = user.memberships[0];
        const list = membership
          ? await request<Project[]>(projects(membership.id))
          : [];
        if (!active) return;
        setProfile(user);
        setItems(list);
        setMessage(
          membership
            ? list.length
              ? ""
              : "No projects in this business yet."
            : "No assigned business.",
        );
      } catch (error) {
        if (!active) return;
        setProfile(undefined);
        setItems([]);
        setMessage(
          error instanceof ApiError && error.status === 401
            ? "Sign in required. Your session is missing or has expired."
            : failure(error),
        );
      } finally {
        if (active) setChecking(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!profile) return;
    const timer = window.setTimeout(
      () => {
        setProfile(undefined);
        setItems([]);
        setMessage("Session expired. Sign in again.");
      },
      Math.max(0, profile.expiresAt - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [profile]);
  async function action(change?: { id: number; status: string }) {
    if (busy || !profile) return;
    setBusy(true);
    try {
      if (change && tenant) {
        const updated = await request<Project>(
          projects(tenant.id) + "/" + change.id,
          "PATCH",
          { status: change.status },
        );
        setItems((previous) =>
          previous.map((p) => (p.id === updated.id ? updated : p)),
        );
        setProfile(await request<Profile>("/auth/me"));
        setMessage("Project status updated.");
      } else {
        await logout();
        setProfile(undefined);
        setItems([]);
        navigate("/login", { replace: true, state: { signedOut: true } });
      }
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setProfile(undefined);
        setItems([]);
        setMessage("Session expired. Sign in again.");
      } else setMessage(failure(error));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div
      className="auth-content security-demo"
      style={checking ? { minHeight: "30rem" } : undefined}
    >
      <div className="auth-kicker">Assessment only</div>
      <h1 ref={heading} tabIndex={-1}>
        Security Demo
      </h1>
      {profile && <p>{profile.email}</p>}
      {tenant && (
        <>
          <h2>
            {tenant.name} <span>{tenant.role}</span>
          </h2>
          {items.map((item) => (
            <article key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              {tenant.role === "ADMIN" ? (
                <label>
                  Status
                  <select
                    disabled={busy}
                    value={item.status}
                    aria-label={"Status for " + item.name}
                    onChange={(e) =>
                      action({ id: item.id, status: e.target.value })
                    }
                  >
                    {["Planned", "Active", "Complete"].map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </label>
              ) : (
                <strong>{item.status} · Read only</strong>
              )}
            </article>
          ))}
        </>
      )}
      <p role="status">{message}</p>
      {checking ? null : profile ? (
        <button className="btn" disabled={busy} onClick={() => action()}>
          Log Out
        </button>
      ) : (
        <Link className="btn" to="/login">
          Log In
        </Link>
      )}
    </div>
  );
}
