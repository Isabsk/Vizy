"use client";

import { useEffect, useState } from "react";

type Style = "Editorial" | "Minimal" | "Bold";
type Palette = "Moss & cream" | "Cobalt studio" | "Warm signal";
type Format = "Single visual" | "Carousel";
type Preferences = {
  topic: string;
  audience: string;
  style: Style;
  palette: Palette;
  format: Format;
};

const initialPreferences: Preferences = {
  topic: "Small ideas can make a big difference.",
  audience: "Creative founders",
  style: "Editorial",
  palette: "Moss & cream",
  format: "Carousel",
};

function isPreferences(value: unknown): value is Preferences {
  if (!value || typeof value !== "object") return false;
  const saved = value as Record<string, unknown>;
  return (
    typeof saved.topic === "string" &&
    typeof saved.audience === "string" &&
    ["Editorial", "Minimal", "Bold"].includes(saved.style as string) &&
    ["Moss & cream", "Cobalt studio", "Warm signal"].includes(saved.palette as string) &&
    ["Single visual", "Carousel"].includes(saved.format as string)
  );
}

const palettes: Record<Palette, { colors: string[]; background: string; ink: string; accent: string }> = {
  "Moss & cream": {
    colors: ["#203c32", "#8ca18a", "#d9dfcf", "#f4f0e5"],
    background: "#f4f0e5",
    ink: "#203c32",
    accent: "#8ca18a",
  },
  "Cobalt studio": {
    colors: ["#162d63", "#3267e3", "#a9c5ff", "#f0f3ff"],
    background: "#f0f3ff",
    ink: "#162d63",
    accent: "#3267e3",
  },
  "Warm signal": {
    colors: ["#4c2922", "#db704d", "#f4c7a6", "#fff1df"],
    background: "#fff1df",
    ink: "#4c2922",
    accent: "#db704d",
  },
};

const styleDescriptions: Record<Style, string> = {
  Editorial: "Thoughtful & refined",
  Minimal: "Quiet & considered",
  Bold: "Bright & confident",
};

const slides = [
  { eyebrow: "A NOTE TO YOURSELF", title: "Small ideas can make a big difference.", copy: "The next big thing often starts with one small, brave step.", number: "01" },
  { eyebrow: "START BEFORE YOU FEEL READY", title: "Make the first version. Then make it better.", copy: "Progress has a way of showing up after you begin.", number: "02" },
  { eyebrow: "KEEP GOING", title: "Consistency is its own kind of magic.", copy: "A little bit, done often, adds up to a lot.", number: "03" },
  { eyebrow: "PASS IT ON", title: "Good ideas get better when we share them.", copy: "Save this for the day you need a gentle nudge.", number: "04" },
];

export default function Home() {
  const [preferences, setPreferences] = useState(initialPreferences);
  const [savedPreferences, setSavedPreferences] = useState(initialPreferences);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("vizy-design-preferences");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isPreferences(parsed)) {
          setPreferences(parsed);
          setSavedPreferences(parsed);
        }
      }
    } catch {
      setStorageError(true);
    }
    setIsReady(true);
  }, []);

  const palette = palettes[savedPreferences.palette];
  const slide = slides[activeSlide];
  const isCarousel = savedPreferences.format === "Carousel";
  const hasUnsavedChanges =
    JSON.stringify(preferences) !== JSON.stringify(savedPreferences);

  function updatePreference<K extends keyof Preferences>(key: K, value: Preferences[K]) {
    setPreferences((current) => ({ ...current, [key]: value }));
  }

  function savePreferences() {
    try {
      window.localStorage.setItem("vizy-design-preferences", JSON.stringify(preferences));
      setSavedPreferences(preferences);
      setActiveSlide(0);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  function resetPreferences() {
    try {
      window.localStorage.setItem("vizy-design-preferences", JSON.stringify(initialPreferences));
      setPreferences(initialPreferences);
      setSavedPreferences(initialPreferences);
      setActiveSlide(0);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a aria-label="Vizy home" className="brand" href="#">
          <span className="brand-mark">v</span>
          <span>vizy</span>
          <span className="brand-divider" />
          <span className="brand-product">Social studio</span>
        </a>
        <div className="topbar-center">
          <span className="workspace-label">Your brand kit</span>
          <span className={`save-status${isReady && !storageError && !hasUnsavedChanges ? " saved" : ""}`}>
            <span className="save-dot" />
            {storageError
              ? "Could not save preferences"
              : !isReady
                ? "Loading preferences"
                : hasUnsavedChanges
                  ? "Unsaved changes"
                  : "Preferences saved"}
          </span>
        </div>
        <a className="topbar-link" href="#preview">View preview <span aria-hidden="true">↗</span></a>
      </header>

      <div className="workspace">
        <section aria-label="Design preferences" className="editor">
          <div className="editor-heading">
            <p className="eyebrow"><span className="sparkle">✳</span> YOUR CREATIVE STUDIO</p>
            <h1>Make your ideas<br />look like <em>you.</em></h1>
            <p className="intro">Tell us how you like things to look. We’ll remember your style for every LinkedIn visual you make.</p>
          </div>

          <div className="form-section">
            <div className="section-title-row">
              <label className="section-title" htmlFor="topic"><span className="step-number">01</span> What are we sharing?</label>
              <span className="optional-label">YOUR MESSAGE</span>
            </div>
            <textarea
              id="topic"
              maxLength={140}
              onChange={(event) => updatePreference("topic", event.target.value)}
              placeholder="The thought, lesson, or story behind your post..."
              value={preferences.topic}
            />
            <div className="input-meta"><span>A starting point for your visual</span><span>{preferences.topic.length}/140</span></div>
          </div>

          <div className="form-section">
            <div className="section-title-row">
              <label className="section-title" htmlFor="audience"><span className="step-number">02</span> Who is it for?</label>
            </div>
            <input
              className="text-input"
              id="audience"
              onChange={(event) => updatePreference("audience", event.target.value)}
              placeholder="e.g. Independent creators"
              value={preferences.audience}
            />
          </div>

          <div className="form-section">
            <div className="section-title-row">
              <h2 className="section-title"><span className="step-number">03</span> Pick your visual style</h2>
            </div>
            <div className="style-options">
              {(["Editorial", "Minimal", "Bold"] as Style[]).map((style) => (
                <button
                  aria-pressed={preferences.style === style}
                  className={`style-card ${style.toLowerCase()}${preferences.style === style ? " selected" : ""}`}
                  key={style}
                  onClick={() => updatePreference("style", style)}
                  type="button"
                >
                  <span className="style-art" aria-hidden="true"><i /><i /><i /></span>
                  <span className="style-name">{style}</span>
                  <span className="style-caption">{styleDescriptions[style]}</span>
                  {preferences.style === style && <span className="selected-check" aria-hidden="true">✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="form-section">
            <div className="section-title-row">
              <h2 className="section-title"><span className="step-number">04</span> Choose your colors</h2>
            </div>
            <div className="palette-options">
              {(Object.keys(palettes) as Palette[]).map((name) => (
                <button
                  aria-pressed={preferences.palette === name}
                  className={`palette-card${preferences.palette === name ? " selected" : ""}`}
                  key={name}
                  onClick={() => updatePreference("palette", name)}
                  type="button"
                >
                  <span className="palette-swatches">{palettes[name].colors.map((color) => <i key={color} style={{ backgroundColor: color }} />)}</span>
                  <span className="palette-name">{name}</span>
                  {preferences.palette === name && <span className="palette-check" aria-hidden="true">✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="form-section format-section">
            <div className="section-title-row">
              <h2 className="section-title"><span className="step-number">05</span> Where will it go?</h2>
            </div>
            <div className="format-options">
              {(["Single visual", "Carousel"] as Format[]).map((format) => (
                <button
                  aria-pressed={preferences.format === format}
                  className={`format-card${preferences.format === format ? " selected" : ""}`}
                  key={format}
                  onClick={() => updatePreference("format", format)}
                  type="button"
                >
                  <span aria-hidden="true" className={`format-icon ${format === "Carousel" ? "stack-icon" : ""}`}>
                    {format === "Carousel" ? <><i /><i /><i /></> : <i />}
                  </span>
                  <span><b>{format}</b><small>{format === "Carousel" ? "Swipeable LinkedIn slides" : "One polished post graphic"}</small></span>
                  <span className="radio-dot" />
                </button>
              ))}
            </div>
          </div>

          <div className="editor-footer">
            <button className="save-button" onClick={savePreferences} type="button">
              Save my preferences <span aria-hidden="true">→</span>
            </button>
            <button className="reset-button" onClick={resetPreferences} type="button">Reset to example</button>
          </div>
          <p className="privacy-note"><span aria-hidden="true">◈</span> Your style is saved on this device and ready for your next post.</p>
        </section>

        <section aria-label="LinkedIn visual preview" className="preview-area" id="preview">
          <div className="preview-heading">
            <div>
              <p className="eyebrow">YOUR LINKEDIN PREVIEW</p>
              <h2>A look that feels like you<span>.</span></h2>
            </div>
            <span className="preview-badge"><span /> {isCarousel ? "CAROUSEL" : "SINGLE VISUAL"}</span>
          </div>

          <div className="preview-layout">
            <div className="linkedin-post">
              <div className="post-author">
                <div className="author-avatar">S</div>
                <div className="author-meta"><b>Your name here</b><span>{savedPreferences.audience || "Your audience"} · 1st</span><span>Just now · <span aria-label="Visible to anyone">◎</span></span></div>
                <span className="post-more" aria-hidden="true">···</span>
              </div>
              <p className="post-copy">{savedPreferences.topic || "Your idea will appear here."} <span>#creativity&nbsp; #growth</span></p>
              <div
                className={`social-art ${savedPreferences.style.toLowerCase()}`}
                style={{ "--art-bg": palette.background, "--art-ink": palette.ink, "--art-accent": palette.accent } as React.CSSProperties}
              >
                <div className="art-decoration decor-one" />
                <div className="art-decoration decor-two" />
                <div className="art-topline"><span className="art-logo"><i /> your brand</span><span>{isCarousel ? "A 4-PART SERIES" : "A THOUGHT TO KEEP"}</span></div>
                <div className="art-content">
                  <span className="art-eyebrow">{slide.eyebrow}</span>
                  <h3>{isCarousel ? slide.title : savedPreferences.topic || slide.title}</h3>
                  <p>{slide.copy}</p>
                </div>
                <div className="art-bottomline"><span>MAKE SOMETHING MEANINGFUL</span><span>{isCarousel ? slide.number : "V / 01"}</span></div>
                <div className="art-orbit" aria-hidden="true"><i /><i /><i /></div>
              </div>
              <div className="post-reactions"><span><i>♥</i><i>•</i><i>✦</i></span><span>24 comments · 3 reposts</span></div>
              <div className="post-actions"><span>♡ Like</span><span>▤ Comment</span><span>↻ Repost</span><span>➤ Send</span></div>
            </div>
            <aside className="preview-side">
              <div className="slide-info">
                <span className="slide-count">{isCarousel ? `SLIDE ${String(activeSlide + 1).padStart(2, "0")} / 04` : "POST FORMAT"}</span>
                <h3>{isCarousel ? "Swipe to explore" : "Made for the feed"}</h3>
                <p>{isCarousel ? "A focused, easy-to-follow story. Your saved look carries across every slide." : "One memorable idea, shaped in your signature style."}</p>
                {isCarousel && (
                  <div className="slide-controls">
                    <button aria-label="Previous slide" disabled={activeSlide === 0} onClick={() => setActiveSlide((current) => current - 1)} type="button">←</button>
                    <div className="slide-dots">{slides.map((item, index) => <button aria-label={`Show slide ${index + 1}`} aria-current={activeSlide === index} key={item.number} onClick={() => setActiveSlide(index)} type="button" />)}</div>
                    <button aria-label="Next slide" disabled={activeSlide === slides.length - 1} onClick={() => setActiveSlide((current) => current + 1)} type="button">→</button>
                  </div>
                )}
              </div>
              <div className="saved-style-card">
                <div className="saved-style-heading"><span className="saved-style-icon">✳</span><span><b>Your saved style</b><small>Applied to this design</small></span><span className="saved-check">✓</span></div>
                <div className="saved-style-details"><span><i className={`style-dot ${savedPreferences.style.toLowerCase()}`} />{savedPreferences.style}</span><span><i className="color-dots">{palette.colors.slice(0, 3).map((color) => <b key={color} style={{ backgroundColor: color }} />)}</i>{savedPreferences.palette}</span></div>
                <div className="saved-format"><span>FORMAT</span><b>{savedPreferences.format}</b></div>
              </div>
              <div className="tip-card"><span aria-hidden="true">✦</span><p><b>Built for LinkedIn</b><small>Clear, readable type and a square format that looks right in the feed.</small></p></div>
            </aside>
          </div>

          {isCarousel && (
            <div className="carousel-strip">
              <div className="strip-heading"><b>Your carousel</b><span>Tap a slide to preview it</span></div>
              <div className="slide-thumbnails">
                {slides.map((item, index) => (
                  <button
                    aria-label={`Preview slide ${index + 1}`}
                    aria-pressed={activeSlide === index}
                    className={`thumbnail${activeSlide === index ? " active" : ""}`}
                    key={item.number}
                    onClick={() => setActiveSlide(index)}
                    style={{ "--art-bg": palette.background, "--art-ink": palette.ink, "--art-accent": palette.accent } as React.CSSProperties}
                    type="button"
                  >
                    <span>{item.eyebrow}</span><b>{item.title}</b><i>{item.number}</i>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="preview-footnote"><span>✦</span> Preferences are saved for your next LinkedIn design.</div>
        </section>
      </div>
    </main>
  );
}
