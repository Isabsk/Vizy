"use client";

import { useState } from "react";

type Palette = {
  name: string;
  colors: [string, string, string, string];
  background: string;
  foreground: string;
  accent: string;
  muted: string;
};

type Direction = "Soft minimal" | "Editorial" | "Playful";
type FontPair = "Modern sans" | "Classic serif" | "Soft rounded";
type Section = "Hero" | "Featured collection" | "Testimonials" | "Newsletter";

const palettes: Palette[] = [
  {
    name: "Olive grove",
    colors: ["#273d30", "#829477", "#dce3d6", "#f5f4ed"],
    background: "#f5f4ed",
    foreground: "#273d30",
    accent: "#829477",
    muted: "#dce3d6",
  },
  {
    name: "Sunday peach",
    colors: ["#593e37", "#d88c72", "#f1d8c8", "#fbf5ee"],
    background: "#fbf5ee",
    foreground: "#593e37",
    accent: "#d88c72",
    muted: "#f1d8c8",
  },
  {
    name: "Midnight blue",
    colors: ["#1e2d4a", "#6279a5", "#d4ddeb", "#f3f5f9"],
    background: "#f3f5f9",
    foreground: "#1e2d4a",
    accent: "#6279a5",
    muted: "#d4ddeb",
  },
];

const sections: Section[] = [
  "Hero",
  "Featured collection",
  "Testimonials",
  "Newsletter",
];

const sectionIcons: Record<Section, string> = {
  Hero: "▤",
  "Featured collection": "▦",
  Testimonials: "❞",
  Newsletter: "✉",
};

const fontNames: Record<FontPair, string> = {
  "Modern sans": "DM Sans",
  "Classic serif": "Georgia",
  "Soft rounded": "Trebuchet MS",
};

const initialPrompt =
  "A calm, premium skincare shop inspired by slow mornings and botanical ingredients. Keep it warm, minimal, and easy to browse.";

export default function Home() {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [paletteName, setPaletteName] = useState(palettes[0].name);
  const [direction, setDirection] = useState<Direction>("Soft minimal");
  const [fontPair, setFontPair] = useState<FontPair>("Modern sans");
  const [selectedSections, setSelectedSections] = useState<Section[]>([
    "Hero",
    "Featured collection",
    "Testimonials",
  ]);
  const [generated, setGenerated] = useState({
    prompt: initialPrompt,
    paletteName: palettes[0].name,
    direction: "Soft minimal" as Direction,
    fontPair: "Modern sans" as FontPair,
    sections: ["Hero", "Featured collection", "Testimonials"] as Section[],
  });
  const [generation, setGeneration] = useState(1);
  const [shareStatus, setShareStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );

  const activePalette =
    palettes.find((palette) => palette.name === generated.paletteName) ??
    palettes[0];
  const previewStyle = {
    "--preview-bg": activePalette.background,
    "--preview-fg": activePalette.foreground,
    "--preview-accent": activePalette.accent,
    "--preview-muted": activePalette.muted,
    "--preview-font": fontNames[generated.fontPair],
  } as React.CSSProperties;
  const isEditorial = generated.direction === "Editorial";
  const isPlayful = generated.direction === "Playful";

  function toggleSection(section: Section) {
    setSelectedSections((current) =>
      current.includes(section)
        ? current.filter((item) => item !== section)
        : [...current, section],
    );
  }

  function generateDesign() {
    setGenerated({
      prompt,
      paletteName,
      direction,
      fontPair,
      sections: [...selectedSections],
    });
    setGeneration((current) => current + 1);
  }

  async function sharePreview() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus("copied");
    } catch {
      setShareStatus("error");
    }
  }

  const headline = isPlayful
    ? "Good skin days,\nstarting here."
    : isEditorial
      ? "A little ritual.\nA lot of care."
      : "Make room for\na slower kind of glow.";

  return (
    <main className="app-shell">
      <header className="topbar">
        <a aria-label="Vizy home" className="brand" href="#">
          <span className="brand-mark" aria-hidden="true">
            v
          </span>
          <span>vizy</span>
        </a>
        <div className="topbar-center">
          <span className="workspace-label">Untitled project</span>
          <span className="save-status">
            <span className="save-dot" />
            All changes saved
          </span>
        </div>
        <div className="topbar-actions">
          <button className="share-button" type="button" onClick={sharePreview}>
            ↗{" "}
            <span>
              {shareStatus === "copied"
                ? "Link copied"
                : shareStatus === "error"
                  ? "Copy unavailable"
                  : "Share preview"}
            </span>
          </button>
          <button
            aria-label="User profile"
            className="avatar"
            type="button"
          >
            S
          </button>
        </div>
      </header>

      <div className="workspace">
        <aside aria-label="Project navigation" className="rail">
          <button aria-label="Design brief" className="rail-button active" type="button">
            <span aria-hidden="true">✳</span>
          </button>
          <button aria-label="Components" className="rail-button" type="button">
            <span aria-hidden="true">▦</span>
          </button>
          <button aria-label="Brand styles" className="rail-button" type="button">
            <span aria-hidden="true">◉</span>
          </button>
          <div className="rail-spacer" />
          <button aria-label="Help" className="rail-button" type="button">
            <span aria-hidden="true">?</span>
          </button>
          <div className="rail-avatar">S</div>
        </aside>

        <section aria-label="Design preferences" className="editor">
          <div className="editor-heading">
            <div className="editor-heading-icon">✳</div>
            <div>
              <p className="eyebrow">YOUR CREATIVE STUDIO</p>
              <h1>Let&apos;s make it yours.</h1>
              <p className="intro">
                Tell us what you&apos;re imagining. We&apos;ll find the right
                pieces to bring it to life.
              </p>
            </div>
          </div>

          <div className="form-section prompt-section">
            <div className="section-title-row">
              <label className="section-title" htmlFor="design-prompt">
                <span className="step-number">01</span>
                Your idea
              </label>
              <span className="optional-label">START WITH A PROMPT</span>
            </div>
            <textarea
              id="design-prompt"
              maxLength={500}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="What are you making? Tell us about the feeling, the people, the purpose..."
              value={prompt}
            />
            <div className="prompt-footer">
              <span>Be as specific or dreamy as you like</span>
              <span>{prompt.length}/500</span>
            </div>
            <button
              className="suggestion-chip"
              type="button"
              onClick={() =>
                setPrompt(
                  "A welcoming, sunlit studio for a neighborhood flower shop. A little whimsical, with room for seasonal bouquets and stories from the growers.",
                )
              }
            >
              <span aria-hidden="true">✦</span> Try an example
            </button>
          </div>

          <div className="form-section">
            <div className="section-title-row">
              <h2 className="section-title">
                <span className="step-number">02</span>
                Set the mood
              </h2>
              <span className="optional-label">PICK A DIRECTION</span>
            </div>
            <div className="direction-options">
              {(
                [
                  ["Soft minimal", "◌", "Calm & considered"],
                  ["Editorial", "✳", "Bold & expressive"],
                  ["Playful", "✿", "Bright & friendly"],
                ] as [Direction, string, string][]
              ).map(([name, icon, caption]) => (
                <button
                  aria-pressed={direction === name}
                  className={`direction-card${direction === name ? " selected" : ""}`}
                  key={name}
                  onClick={() => setDirection(name)}
                  type="button"
                >
                  <span className="direction-icon">{icon}</span>
                  <span className="direction-name">{name}</span>
                  <span className="direction-caption">{caption}</span>
                  {direction === name && (
                    <span aria-hidden="true" className="selected-check">
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="form-section">
            <div className="section-title-row">
              <h2 className="section-title">
                <span className="step-number">03</span>
                Choose your colors
              </h2>
              <button
                className="text-button"
                onClick={() => setPaletteName(palettes[0].name)}
                type="button"
              >
                Reset
              </button>
            </div>
            <div className="palette-options">
              {palettes.map((palette) => (
                <button
                  aria-label={`Use ${palette.name} color palette`}
                  aria-pressed={paletteName === palette.name}
                  className={`palette-card${paletteName === palette.name ? " selected" : ""}`}
                  key={palette.name}
                  onClick={() => setPaletteName(palette.name)}
                  type="button"
                >
                  <span className="palette-swatches">
                    {palette.colors.map((color) => (
                      <span key={color} style={{ backgroundColor: color }} />
                    ))}
                  </span>
                  <span className="palette-name">{palette.name}</span>
                  {paletteName === palette.name && (
                    <span aria-hidden="true" className="palette-check">
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="form-section font-section">
            <div className="section-title-row">
              <h2 className="section-title">
                <span className="step-number">04</span>
                Find your type
              </h2>
            </div>
            <div aria-label="Font pairings" className="font-options">
              {(
                [
                  ["Modern sans", "Aa", "Clean & current"],
                  ["Classic serif", "Aa", "A timeless touch"],
                  ["Soft rounded", "Aa", "Warm & welcoming"],
                ] as [FontPair, string, string][]
              ).map(([name, sample, caption]) => (
                <button
                  aria-pressed={fontPair === name}
                  className={`font-card${fontPair === name ? " selected" : ""}`}
                  key={name}
                  onClick={() => setFontPair(name)}
                  type="button"
                >
                  <span className={`font-sample font-${name.toLowerCase().replace(" ", "-")}`}>
                    {sample}
                  </span>
                  <span className="font-name">{name}</span>
                  <span className="font-caption">{caption}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-section components-section">
            <div className="section-title-row">
              <h2 className="section-title">
                <span className="step-number">05</span>
                Pick your building blocks
              </h2>
              <span className="optional-label">FROM OUR LIBRARY</span>
            </div>
            <p className="section-hint">
              We&apos;ll arrange these into a layout that fits your idea.
            </p>
            <div className="component-options">
              {sections.map((section) => (
                <button
                  aria-pressed={selectedSections.includes(section)}
                  className={`component-chip${selectedSections.includes(section) ? " selected" : ""}`}
                  key={section}
                  onClick={() => toggleSection(section)}
                  type="button"
                >
                  <span aria-hidden="true">{sectionIcons[section]}</span>
                  {section}
                  <span aria-hidden="true" className="chip-check">
                    {selectedSections.includes(section) ? "✓" : "+"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="generate-wrap">
            <button
              className="generate-button"
              disabled={!prompt.trim() || selectedSections.length === 0}
              onClick={generateDesign}
              type="button"
            >
              <span aria-hidden="true">✦</span>
              Generate my design
              <span aria-hidden="true" className="generate-arrow">
                →
              </span>
            </button>
            <p className="generate-note">
              Made from your brief and our curated design library
            </p>
          </div>
        </section>

        <section aria-label="Generated design preview" className="preview-area">
          <div className="preview-toolbar">
            <div className="preview-tabs">
              <button className="preview-tab active" type="button">
                <span aria-hidden="true">▧</span> Preview
              </button>
              <button className="preview-tab" type="button">
                <span aria-hidden="true">⌘</span> Components
              </button>
            </div>
            <div className="preview-tools">
              <span className="preview-version">
                {generation > 1 ? `Variation ${generation - 1}` : "First look"}
              </span>
              <span className="toolbar-divider" />
              <button aria-label="Zoom out" className="zoom-button" type="button">
                −
              </button>
              <span className="zoom-level">100%</span>
              <button aria-label="Zoom in" className="zoom-button" type="button">
                +
              </button>
              <button aria-label="Open full preview" className="expand-button" type="button">
                ⛶
              </button>
            </div>
          </div>

          <div className="canvas">
            <div className="browser-window">
              <div className="browser-chrome">
                <div className="browser-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="address-bar">
                  <span aria-hidden="true">⌑</span>
                  littlefern.studio
                </div>
                <span className="browser-menu">···</span>
              </div>
              <div className="storefront" style={previewStyle}>
                <nav aria-label="Store navigation" className="store-nav">
                  <span className="store-logo">little fern<span>®</span></span>
                  <div className="store-links">
                    <span>Shop all</span>
                    <span>Our story</span>
                    <span>Journal</span>
                  </div>
                  <div className="store-icons">
                    <span aria-label="Search">⌕</span>
                    <span aria-label="Shopping bag">♧</span>
                  </div>
                </nav>
                {generated.sections.includes("Hero") && (
                  <section className={`store-hero${isEditorial ? " editorial" : ""}${isPlayful ? " playful" : ""}`}>
                    <div className="hero-copy">
                      <span className="store-kicker">
                        {isPlayful ? "A LITTLE JOY, EVERY DAY" : "GOOD THINGS TAKE TIME"}
                      </span>
                      <h2>{headline}</h2>
                      <p>
                        Thoughtful skincare, made with the good stuff from
                        nature. A gentler routine starts right here.
                      </p>
                      <button className="shop-button" type="button">
                        Explore the collection <span aria-hidden="true">→</span>
                      </button>
                      <div className="hero-footnote">
                        <span className="tiny-sun">✳</span>
                        Kind to your skin. Kinder to the planet.
                      </div>
                    </div>
                    <div aria-label="Skincare product still life" className="hero-art" role="img">
                      <span className="art-sun" />
                      <span className="art-leaf leaf-one" />
                      <span className="art-leaf leaf-two" />
                      <span className="art-leaf leaf-three" />
                      <div className="product-bottle">
                        <span className="bottle-cap" />
                        <span className="bottle-label">
                          <span>little fern</span>
                          <span>daily ritual</span>
                          <span>face oil · 30 ml</span>
                        </span>
                      </div>
                      <div className="product-jar">
                        <span className="jar-lid" />
                        <span className="jar-label">
                          little fern
                          <small>cloud cream</small>
                        </span>
                      </div>
                      <span className="art-caption">plant powered, people loved</span>
                    </div>
                  </section>
                )}
                {generated.sections.includes("Featured collection") && (
                  <section className="collection-section">
                    <div className="collection-heading">
                      <div>
                        <span className="store-kicker">THE EVERYDAY EDIT</span>
                        <h3>A few of our favourites</h3>
                      </div>
                      <span className="view-all">View all products <b>↗</b></span>
                    </div>
                    <div className="product-grid">
                      {[
                        ["Daily Dew", "Hydrating face serum", "$28", "product-one"],
                        ["Cloud Cream", "The everyday moisturiser", "$34", "product-two"],
                        ["Soft Focus", "Nourishing face oil", "$32", "product-three"],
                      ].map(([name, description, price, className], index) => (
                        <article className="product-card" key={name}>
                          <div className={`product-image ${className}`}>
                            <span className="product-badge">
                              {index === 0 ? "BESTSELLER" : index === 1 ? "JUST LANDED" : "DAILY ESSENTIAL"}
                            </span>
                            <div className="mini-product">
                              <span className="mini-cap" />
                              <span className="mini-label">
                                <b>little fern</b>
                                <small>{name.toLowerCase()}</small>
                              </span>
                            </div>
                            <button aria-label={`Add ${name} to bag`} className="add-product" type="button">
                              +
                            </button>
                          </div>
                          <div className="product-detail">
                            <span>
                              <b>{name}</b>
                              <small>{description}</small>
                            </span>
                            <span>{price}</span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
                {generated.sections.includes("Testimonials") && (
                  <section className="testimonial-section">
                    <div className="testimonial-stars">★★★★★</div>
                    <blockquote>
                      “Finally, skincare that feels like a deep breath. My
                      morning routine has become my favourite part of the day.”
                    </blockquote>
                    <span className="testimonial-byline">ELLA M. &nbsp;·&nbsp; VERIFIED CUSTOMER</span>
                  </section>
                )}
                {generated.sections.includes("Newsletter") && (
                  <section className="newsletter-section">
                    <div>
                      <span className="store-kicker">A NOTE FROM THE GARDEN</span>
                      <h3>A little good in your inbox.</h3>
                    </div>
                    <div className="newsletter-form">
                      <span>Your email address</span>
                      <button type="button">Count me in →</button>
                    </div>
                  </section>
                )}
                <footer className="store-footer">
                  <span className="store-logo">little fern<span>®</span></span>
                  <span>Good for you, gentle on the earth.</span>
                  <span>Instagram &nbsp; · &nbsp; Contact</span>
                </footer>
              </div>
            </div>
            <div className="canvas-caption">
              <span className="canvas-caption-dot" />
              {generated.sections.length} building blocks
              <span className="caption-divider">·</span>
              {generated.direction}
              <span className="caption-divider">·</span>
              {generated.paletteName}
            </div>
          </div>

          <div className="preview-insight">
            <span className="insight-spark">✦</span>
            <p>
              <b>A little design note</b>
              <span>
                {generated.prompt.trim()
                  ? `This ${generated.direction.toLowerCase()} direction pairs ${generated.paletteName.toLowerCase()} tones with a curated set of ${generated.sections.length} building blocks.`
                  : "Add a few words about your idea and we’ll shape the design around it."}
              </span>
            </p>
            <button
              aria-label="Generate another variation"
              className="refresh-button"
              onClick={generateDesign}
              type="button"
            >
              ↻
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
