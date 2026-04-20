import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/show")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message ?? "Failed to load");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <main className="page">
        <p className="muted">Loading survivors…</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <p className="error">
          Could not reach the API ({error}). Start Spring Boot on port 8080, then refresh.
        </p>
      </main>
    );
  }

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">Fan page demo</p>
        <h1 className="title">{data.title}</h1>
        <p className="tagline">{data.tagline}</p>
      </header>

      <section className="card synopsis">
        <h2>About</h2>
        <p>{data.synopsis}</p>
      </section>

      <section className="card">
        <h2>Characters</h2>
        <ul className="character-list">
          {data.characters.map((c) => (
            <li key={c.name} className="character">
              <div className="character-name">{c.name}</div>
              <div className="character-role">{c.role}</div>
              <div className="character-status">{c.status}</div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
