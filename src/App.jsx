import { useState, useEffect } from "react";

// ─── CONSTANTS ──────────────────────────────────────────────────────────────

const C = {
  bg: "#1a0d1a",
  bgMid: "#2d1a2d",
  plum: "#682e66",
  sky: "#a3c5e0",
  gold: "#d4af36",
  cream: "#f5f2eb",
  pink: "#d155ae",
};

const STREAM_COLORS = [
  "#a3c5e0","#d4af36","#d155ae","#8b5cf6",
  "#10b981","#f59e0b","#682e66","#ef4444",
];

const TYPES = [
  {
    key: "digital", label: "Digital Product", emoji: "📦",
    defaultPrice: 47, defaultName: "Digital Product",
    unit: "sales/mo", priceUnit: "per sale", max: 200,
    hint: "Guides, templates, mini-courses",
    tip: "Create once. AI helps you build faster and write better copy.",
  },
  {
    key: "course", label: "Online Course", emoji: "🎓",
    defaultPrice: 197, defaultName: "Online Course",
    unit: "sales/mo", priceUnit: "per sale", max: 100,
    hint: "Signature programs, workshops",
    tip: "Higher price = fewer sales needed. AI builds curriculum fast.",
  },
  {
    key: "affiliate", label: "Affiliate Product", emoji: "🔗",
    defaultPrice: 30, defaultName: "Affiliate Product",
    unit: "sales/mo", priceUnit: "commission/sale", max: 300,
    hint: "Commission-based referrals",
    tip: "No product creation. Compounds with audience growth.",
  },
  {
    key: "coaching1", label: "1:1 Coaching", emoji: "🧭",
    defaultPrice: 500, defaultName: "1:1 Coaching",
    unit: "clients/mo", priceUnit: "per client/mo", max: 20,
    hint: "Private coaching clients",
    tip: "High margin, low volume. AI handles admin so you stay in flow.",
  },
  {
    key: "group", label: "Group Coaching", emoji: "👥",
    defaultPrice: 297, defaultName: "Group Program",
    unit: "members", priceUnit: "per member/mo", max: 50,
    hint: "Group programs, masterminds",
    tip: "Scale your time. One session serves many.",
  },
  {
    key: "community", label: "Membership", emoji: "🏛️",
    defaultPrice: 37, defaultName: "Membership Community",
    unit: "members", priceUnit: "per member/mo", max: 500,
    hint: "Monthly recurring members",
    tip: "Recurring revenue = predictability. The gold standard.",
  },
  {
    key: "service", label: "Done-For-You", emoji: "🛠️",
    defaultPrice: 1500, defaultName: "DFY Service",
    unit: "projects/mo", priceUnit: "per project", max: 10,
    hint: "AI setup, workflows, content",
    tip: "High ticket, low volume. Best bridge income for corporate-to-online.",
  },
  {
    key: "newsletter", label: "Paid Newsletter", emoji: "✍️",
    defaultPrice: 7, defaultName: "Paid Newsletter",
    unit: "subscribers", priceUnit: "per subscriber/mo", max: 1000,
    hint: "Monthly paid subscribers",
    tip: "Slow to start, compounds hard. AI keeps you publishing.",
  },
];

const fmt = (v) =>
  v >= 1000
    ? `$${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k`
    : `$${Math.round(v).toLocaleString()}`;

// Controlled text input that only commits a real number on blur,
// preventing the "0499" leading-zero problem with type="number"
function PriceInput({ value, onChange, style }) {
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);

  // Keep draft in sync when parent value changes externally (e.g. scenario buttons)
  useEffect(() => {
    if (!focused) setDraft(String(value));
  }, [value, focused]);

  const commit = () => {
    setFocused(false);
    const parsed = parseFloat(draft.replace(/[^0-9.]/g, ""));
    const next = isNaN(parsed) ? 0 : Math.max(0, parsed);
    setDraft(String(next));
    onChange(next);
  };

  return (
    <input
      type="text"
      inputMode="decimal"
      value={focused ? draft : String(value)}
      onFocus={() => { setFocused(true); setDraft(String(value)); }}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => { if (e.key === "Enter") e.target.blur(); }}
      style={style}
    />
  );
}

const barColor = (p) =>
  p < 0.3 ? C.sky : p < 0.6 ? C.gold : p < 0.85 ? C.pink : C.plum;

let uid = 1;

// ─── ROOT ────────────────────────────────────────────────────────────────────

export default function App() {
  const [step, setStep] = useState(0);
  const [items, setItems] = useState([]);
  const [goal, setGoal] = useState(5000);

  const countByType = {};
  TYPES.forEach((t) => {
    countByType[t.key] = items.filter((i) => i.typeKey === t.key).length;
  });

  const addItem = (type) => {
    const count = countByType[type.key];
    const name = count === 0 ? type.defaultName : `${type.defaultName} ${count + 1}`;
    setItems((prev) => [
      ...prev,
      {
        id: uid++,
        typeKey: type.key,
        emoji: type.emoji,
        name,
        price: type.defaultPrice,
        priceUnit: type.priceUnit,
        unit: type.unit,
        max: type.max,
        tip: type.tip,
        volume: Math.max(1, Math.round(type.max * 0.03)),
      },
    ]);
  };

  const updateItem = (id, field, val) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, [field]: val } : i))
    );

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const monthlyTotal = items.reduce((s, i) => s + i.volume * i.price, 0);

  return (
    <div
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: `linear-gradient(135deg, ${C.bg} 0%, ${C.bgMid} 40%, ${C.bg} 100%)`,
        minHeight: "100vh",
        color: C.cream,
        position: "relative",
      }}
    >
      {/* Glow orbs */}
      <div style={{ position: "fixed", top: "-100px", right: "-100px", width: "400px", height: "400px", background: "radial-gradient(circle, rgba(209,85,174,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "-80px", left: "-80px", width: "350px", height: "350px", background: "radial-gradient(circle, rgba(163,197,224,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />

      <style>{`
        input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:18px; height:18px; border-radius:50%; background:#f5f2eb; border:2px solid #d155ae; cursor:pointer; box-shadow:0 0 8px rgba(209,85,174,0.4); }
        input[type=range]::-moz-range-thumb { width:18px; height:18px; border-radius:50%; background:#f5f2eb; border:2px solid #d155ae; cursor:pointer; }
        input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button { -webkit-appearance:none; margin:0; }
        * { box-sizing:border-box; }
        html, body { overflow-x:hidden; }
        .type-btn:hover { background:rgba(104,46,102,0.3) !important; border-color:rgba(209,85,174,0.4) !important; transform:translateY(-2px); }
        .remove-btn:hover { color:#ef4444 !important; }
        .back-btn:hover { color:rgba(245,242,235,0.7) !important; }
        @media (max-width: 480px) {
          .portfolio-row { flex-wrap:wrap !important; }
          .portfolio-row .price-group { margin-left:32px; }
          .type-grid { grid-template-columns:repeat(2, 1fr) !important; }
        }
      `}</style>

      {step === 0 ? (
        <Step0 onStart={() => setStep(1)} />
      ) : step === 1 ? (
        <Step1
          items={items}
          countByType={countByType}
          onAdd={addItem}
          onUpdate={updateItem}
          onRemove={removeItem}
          onNext={() => setStep(2)}
          goal={goal}
          onGoalChange={setGoal}
        />
      ) : (
        <Step2
          items={items}
          onUpdate={updateItem}
          onBack={() => setStep(1)}
          monthlyTotal={monthlyTotal}
          goal={goal}
        />
      )}    </div>
  );
}

// ─── STEP 0: WELCOME ─────────────────────────────────────────────────────────

function Step0({ onStart }) {
  const steps = [
    { n: "01", title: "Set your goal", body: "Before anything else, you name the number that would make your current situation feel optional. Not someone else's number. Yours." },
    { n: "02", title: "Build your portfolio", body: "Choose the income streams you have — or want to build. Add multiple of the same type. Give each one a name and a price." },
    { n: "03", title: "Move the sliders", body: "Adjust volume for each stream and watch your monthly total update in real time. Change prices. Run scenarios. See what's actually possible." },
  ];

  const truths = [
    { emoji: "🧠", text: "Vague goals produce vague results. A number gives your brain something to actually work toward." },
    { emoji: "📊", text: "Most people overestimate what they can build in 3 months and underestimate what's possible in 2 years." },
    { emoji: "🔀", text: "Diversified income isn't a nice-to-have. One stream dries up. A portfolio doesn't." },
    { emoji: "🤖", text: "AI has collapsed the time and cost it takes to build online. The math is different now than it was 3 years ago." },
  ];

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "48px 24px" }}>

      {/* Hero */}
      <div style={{ textAlign: "center", marginBottom: "52px" }}>
        <div style={{
          display: "inline-block",
          fontSize: "11px", letterSpacing: "5px", textTransform: "uppercase",
          color: C.pink, marginBottom: "20px",
          padding: "6px 18px", border: `1px solid ${C.pink}40`,
          borderRadius: "30px",
        }}>
          Free Income Calculator
        </div>

        <h1 style={{
          fontSize: "clamp(32px, 6vw, 54px)", fontWeight: "300",
          lineHeight: "1.15", margin: "0 0 20px", color: C.cream,
        }}>
          What could your online<br />
          business <span style={{ color: C.pink, fontStyle: "italic", fontWeight: "400" }}>actually</span> make?
        </h1>

        <p style={{
          fontSize: "17px", lineHeight: "1.75",
          color: "rgba(245,242,235,0.6)", maxWidth: "520px",
          margin: "0 auto 12px",
        }}>
          This calculator was built for women who are building an online income alongside real life — 
          not instead of it.
        </p>
        <p style={{
          fontSize: "15px", lineHeight: "1.7",
          color: "rgba(245,242,235,0.4)", maxWidth: "480px",
          margin: "0 auto",
        }}>
          No fluff. No hype. Just your numbers, your income streams, and a clear picture 
          of how far you actually are from the life you're building toward.
        </p>
      </div>

      {/* Why goals matter */}
      <div style={{
        background: "rgba(104,46,102,0.2)",
        border: "1px solid rgba(104,46,102,0.4)",
        borderRadius: "20px", padding: "28px 30px",
        marginBottom: "36px",
      }}>
        <div style={{
          fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase",
          color: C.gold, marginBottom: "14px",
        }}>
          Why start with a goal?
        </div>
        <p style={{
          fontSize: "15px", lineHeight: "1.75",
          color: "rgba(245,242,235,0.7)", margin: "0 0 20px",
        }}>
          Most people think about income in a vague, wishful way. <em>"I want to make more money online."</em> That's not a goal. That's a mood.
        </p>
        <p style={{
          fontSize: "15px", lineHeight: "1.75",
          color: "rgba(245,242,235,0.7)", margin: "0 0 20px",
        }}>
          A real goal is a number. A number you can build toward, measure against, and actually feel when you hit it. 
          Research on goal-setting consistently shows that specific, written goals are dramatically more likely to be achieved than fuzzy intentions.
        </p>
        <p style={{
          fontSize: "15px", lineHeight: "1.75",
          color: "rgba(245,242,235,0.55)", margin: "0",
          fontStyle: "italic",
        }}>
          "What you think about, you bring about" — but you have to be thinking about something specific.
        </p>
      </div>

      {/* 4 truths */}
      <div style={{ marginBottom: "40px" }}>
        <div style={{
          fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase",
          color: C.gold, marginBottom: "16px",
        }}>
          Before you start, know this
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {truths.map((t, i) => (
            <div key={i} style={{
              display: "flex", gap: "14px", alignItems: "flex-start",
              padding: "14px 18px",
              background: "rgba(245,242,235,0.08)",
              border: "1px solid rgba(245,242,235,0.14)",
              borderRadius: "12px",
            }}>
              <span style={{ fontSize: "22px", flexShrink: 0 }}>{t.emoji}</span>
              <p style={{ margin: 0, fontSize: "14px", lineHeight: "1.65", color: "rgba(245,242,235,0.6)" }}>
                {t.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div style={{ marginBottom: "48px" }}>
        <div style={{
          fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase",
          color: C.gold, marginBottom: "16px",
        }}>
          How it works
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              display: "flex", gap: "18px", alignItems: "flex-start",
              padding: "18px 20px",
              background: "rgba(245,242,235,0.08)",
              border: "1px solid rgba(245,242,235,0.13)",
              borderRadius: "14px",
              position: "relative",
            }}>
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div style={{
                  position: "absolute", left: "33px", bottom: "-4px",
                  width: "1px", height: "8px",
                  background: "rgba(209,85,174,0.2)",
                }} />
              )}
              <div style={{
                fontSize: "11px", fontWeight: "700", color: C.pink,
                letterSpacing: "1px", flexShrink: 0, marginTop: "3px",
                width: "24px",
              }}>
                {s.n}
              </div>
              <div>
                <div style={{ fontSize: "15px", fontWeight: "600", color: C.cream, marginBottom: "5px" }}>
                  {s.title}
                </div>
                <div style={{ fontSize: "13px", color: "rgba(245,242,235,0.5)", lineHeight: "1.6" }}>
                  {s.body}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: "center" }}>
        <button
          onClick={onStart}
          style={{
            background: `linear-gradient(135deg, ${C.plum}, ${C.pink})`,
            border: "none", borderRadius: "50px",
            padding: "18px 56px",
            color: C.cream, fontSize: "17px",
            fontFamily: "inherit", fontWeight: "600",
            cursor: "pointer", letterSpacing: "0.5px",
            boxShadow: "0 6px 32px rgba(209,85,174,0.4)",
            transition: "all 0.25s",
            display: "inline-block",
          }}
          onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
          onMouseLeave={e => e.target.style.transform = "translateY(0)"}
        >
          Let's build your portfolio →
        </button>
        <p style={{
          marginTop: "14px", fontSize: "12px",
          color: "rgba(245,242,235,0.25)", fontStyle: "italic",
        }}>
          Takes about 3 minutes. No signup required.
        </p>
      </div>
    </div>
  );
}

// ─── STEP 1: PORTFOLIO BUILDER ────────────────────────────────────────────────

function Step1({ items, countByType, onAdd, onUpdate, onRemove, onNext, goal, onGoalChange }) {
  const PRESETS = [2000, 5000, 8000, 10000];

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "32px 20px" }}>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "36px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: C.gold, marginBottom: "12px" }}>
          Step 1 of 2
        </div>
        <h1 style={{ fontSize: "clamp(26px, 5vw, 40px)", fontWeight: "400", margin: "0 0 10px", lineHeight: "1.2" }}>
          Build Your <span style={{ color: C.pink, fontStyle: "italic" }}>Portfolio</span>
        </h1>
        <p style={{ color: C.sky, fontSize: "14px", margin: 0, opacity: 0.8, lineHeight: "1.6" }}>
          Add the income streams you have — or want to build.<br />
          You can add multiple of the same type.
        </p>
      </div>

      {/* Goal setter */}
      <div style={{
        background: "rgba(212,175,54,0.07)",
        border: "1px solid rgba(212,175,54,0.2)",
        borderRadius: "16px", padding: "20px 24px",
        marginBottom: "32px",
      }}>
        <div style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: C.gold, marginBottom: "6px" }}>
          Your monthly income goal
        </div>
        <p style={{ fontSize: "13px", color: "rgba(245,242,235,0.5)", margin: "0 0 16px", lineHeight: "1.5" }}>
          What monthly revenue would make your current situation feel optional? Pick a preset or type your own.
        </p>

        {/* Preset buttons */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
          {PRESETS.map((p) => (
            <button
              key={p}
              onClick={() => onGoalChange(p)}
              style={{
                padding: "8px 18px", borderRadius: "30px",
                border: `1.5px solid ${goal === p ? C.gold : "rgba(212,175,54,0.25)"}`,
                background: goal === p ? "rgba(212,175,54,0.15)" : "transparent",
                color: goal === p ? C.gold : "rgba(245,242,235,0.45)",
                fontFamily: "inherit", fontSize: "13px",
                fontWeight: goal === p ? "600" : "400",
                cursor: "pointer", transition: "all 0.2s",
              }}
            >
              ${p.toLocaleString()}/mo
            </button>
          ))}
        </div>

        {/* Custom input */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ color: C.gold, fontSize: "15px", fontWeight: "600" }}>$</span>
          <PriceInput
            value={goal}
            onChange={(val) => onGoalChange(val || 1000)}
            style={{
              width: "110px",
              background: "rgba(212,175,54,0.08)",
              border: "1px solid rgba(212,175,54,0.3)",
              borderRadius: "8px",
              color: C.gold, fontFamily: "inherit",
              fontSize: "16px", fontWeight: "600",
              padding: "6px 12px", outline: "none",
            }}
          />
          <span style={{ fontSize: "13px", color: "rgba(245,242,235,0.35)" }}>/month custom goal</span>
        </div>
      </div>

      {/* Type Grid */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(245,242,235,0.3)", marginBottom: "14px" }}>
          Tap to add
        </div>
        <div className="type-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))", gap: "10px" }}>
          {TYPES.map((type) => {
            const count = countByType[type.key] || 0;
            return (
              <button
                key={type.key}
                className="type-btn"
                onClick={() => onAdd(type)}
                style={{
                  background: count > 0 ? "rgba(104,46,102,0.18)" : "rgba(245,242,235,0.09)",
                  border: `1px solid ${count > 0 ? "rgba(209,85,174,0.3)" : "rgba(245,242,235,0.1)"}`,
                  borderRadius: "14px", padding: "14px 12px",
                  cursor: "pointer", color: C.cream,
                  fontFamily: "inherit", textAlign: "left",
                  transition: "all 0.2s", position: "relative",
                }}
              >
                {count > 0 && (
                  <div style={{
                    position: "absolute", top: "8px", right: "10px",
                    background: C.pink, color: C.bg,
                    fontSize: "10px", fontWeight: "700",
                    width: "18px", height: "18px",
                    borderRadius: "50%",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {count}
                  </div>
                )}
                <div style={{ fontSize: "24px", marginBottom: "6px" }}>{type.emoji}</div>
                <div style={{ fontSize: "13px", fontWeight: "600", marginBottom: "3px" }}>{type.label}</div>
                <div style={{ fontSize: "11px", color: "rgba(245,242,235,0.4)", lineHeight: "1.4" }}>{type.hint}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Portfolio list */}
      {items.length > 0 && (
        <div style={{ marginBottom: "28px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "rgba(245,242,235,0.3)", marginBottom: "14px" }}>
            Your portfolio — {items.length} item{items.length !== 1 ? "s" : ""}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {items.map((item, idx) => (
              <PortfolioRow
                key={item.id}
                item={item}
                color={STREAM_COLORS[idx % STREAM_COLORS.length]}
                onUpdate={onUpdate}
                onRemove={onRemove}
              />
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <div style={{ textAlign: "center", paddingBottom: "24px" }}>
        {items.length === 0 ? (
          <p style={{ color: "rgba(245,242,235,0.3)", fontSize: "14px", fontStyle: "italic" }}>
            Add at least one income stream above to continue.
          </p>
        ) : (
          <button
            onClick={onNext}
            style={{
              background: `linear-gradient(135deg, ${C.plum}, ${C.pink})`,
              border: "none", borderRadius: "40px",
              padding: "14px 44px",
              color: C.cream, fontSize: "16px",
              fontFamily: "inherit", fontWeight: "600",
              cursor: "pointer", letterSpacing: "0.5px",
              boxShadow: "0 4px 24px rgba(209,85,174,0.35)",
              transition: "all 0.2s",
            }}
          >
            Calculate My Income →
          </button>
        )}
      </div>
    </div>
  );
}

function PortfolioRow({ item, color, onUpdate, onRemove }) {
  return (
    <div
      className="portfolio-row"
      style={{
        display: "flex", alignItems: "center", gap: "12px",
        background: "rgba(245,242,235,0.09)",
        border: `1px solid ${color}25`,
        borderLeft: `3px solid ${color}`,
        borderRadius: "12px", padding: "12px 16px",
      }}
    >
      <span style={{ fontSize: "20px", flexShrink: 0 }}>{item.emoji}</span>

      {/* Name input */}
      <input
        type="text"
        value={item.name}
        onChange={(e) => onUpdate(item.id, "name", e.target.value)}
        style={{
          flex: 1, background: "transparent", border: "none",
          borderBottom: "1px solid rgba(245,242,235,0.12)",
          color: C.cream, fontFamily: "inherit",
          fontSize: "14px", padding: "2px 4px",
          outline: "none", minWidth: 0,
        }}
      />

      {/* Price input */}
      <div className="price-group" style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
        <span style={{ color: C.gold, fontSize: "13px", fontWeight: "600" }}>$</span>
        <PriceInput
          value={item.price}
          onChange={(val) => onUpdate(item.id, "price", val)}
          style={{
            width: "70px",
            background: "rgba(212,175,54,0.1)",
            border: "1px solid rgba(212,175,54,0.3)",
            borderRadius: "6px",
            color: C.gold, fontFamily: "inherit",
            fontSize: "13px", padding: "4px 8px",
            outline: "none", textAlign: "right",
          }}
        />
        <span style={{ fontSize: "11px", color: "rgba(245,242,235,0.3)", whiteSpace: "nowrap" }}>
          {item.priceUnit.replace("per ", "/")}
        </span>
      </div>

      {/* Remove */}
      <button
        className="remove-btn"
        onClick={() => onRemove(item.id)}
        style={{
          background: "none", border: "none",
          color: "rgba(245,242,235,0.25)",
          fontSize: "20px", cursor: "pointer",
          padding: "0 4px", lineHeight: 1,
          flexShrink: 0, transition: "color 0.2s",
        }}
      >
        ×
      </button>
    </div>
  );
}

// ─── STEP 2: CALCULATOR ───────────────────────────────────────────────────────

function Step2({ items, onUpdate, onBack, monthlyTotal, goal }) {
  const [openTip, setOpenTip] = useState(null);
  const yearlyTotal = monthlyTotal * 12;
  const exitMonths = monthlyTotal > 0 ? Math.ceil(goal / monthlyTotal) : null;

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto", padding: "32px 20px" }}>

      {/* Back link */}
      <button
        className="back-btn"
        onClick={onBack}
        style={{
          background: "none", border: "none",
          color: "rgba(245,242,235,0.4)", fontSize: "13px",
          fontFamily: "inherit", cursor: "pointer",
          marginBottom: "24px", padding: 0,
          display: "flex", alignItems: "center", gap: "6px",
          transition: "color 0.2s",
        }}
      >
        ← Edit my portfolio
      </button>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: C.gold, marginBottom: "12px" }}>
          Step 2 of 2
        </div>
        <h1 style={{ fontSize: "clamp(26px, 5vw, 40px)", fontWeight: "400", margin: "0 0 8px", lineHeight: "1.2" }}>
          What Could You <span style={{ color: C.pink, fontStyle: "italic" }}>Actually Make?</span>
        </h1>
        <p style={{ color: C.sky, fontSize: "14px", margin: 0, opacity: 0.8 }}>
          Move the sliders. Adjust any price. Watch the total shift.
        </p>
      </div>

      {/* Totals block */}
      <TotalDisplay monthlyTotal={monthlyTotal} yearlyTotal={yearlyTotal} exitMonths={exitMonths} goal={goal} />

      {/* Slider cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "24px" }}>
        {items.map((item, idx) => (
          <SliderCard
            key={item.id}
            item={item}
            color={STREAM_COLORS[idx % STREAM_COLORS.length]}
            isOpen={openTip === item.id}
            onToggleTip={() => setOpenTip(openTip === item.id ? null : item.id)}
            onUpdate={onUpdate}
          />
        ))}
      </div>

      {/* Revenue mix bar */}
      {monthlyTotal > 0 && <RevenueMix items={items} total={monthlyTotal} />}

      {/* Footer quote */}
      <div style={{
        textAlign: "center", marginTop: "40px", padding: "24px",
        borderTop: "1px solid rgba(245,242,235,0.07)",
      }}>
        <p style={{
          fontSize: "14px", fontStyle: "italic",
          color: "rgba(245,242,235,0.35)", lineHeight: "1.7",
          maxWidth: "480px", margin: "0 auto",
        }}>
          "What you think about, you bring about."<br />
          <span style={{ fontSize: "12px" }}>— But first you gotta see the numbers clearly.</span>
        </p>
      </div>
    </div>
  );
}

function TotalDisplay({ monthlyTotal, yearlyTotal, exitMonths, goal }) {
  const pct = Math.min(1, monthlyTotal / (goal * 2));
  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(104,46,102,0.4) 0%, rgba(209,85,174,0.15) 100%)",
      border: "1px solid rgba(209,85,174,0.3)",
      borderRadius: "20px", padding: "28px 32px",
      textAlign: "center", backdropFilter: "blur(10px)",
    }}>
      <div style={{ fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: C.sky, marginBottom: "8px" }}>
        Monthly Revenue
      </div>
      <div style={{
        fontSize: "clamp(44px, 8vw, 72px)", fontWeight: "300",
        color: C.cream, lineHeight: "1", marginBottom: "4px",
        transition: "all 0.3s",
      }}>
        {fmt(monthlyTotal)}
      </div>
      <div style={{ color: C.gold, fontSize: "14px", marginBottom: "20px" }}>
        {fmt(yearlyTotal)} / year
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: "12px" }}>
        <div style={{
          display: "flex", justifyContent: "space-between",
          fontSize: "11px", color: "rgba(245,242,235,0.35)",
          marginBottom: "6px",
        }}>
          <span>$0</span>
          <span style={{ color: C.gold }}>Your goal: {fmt(goal)}/mo</span>
          <span>{fmt(goal * 2)}</span>
        </div>
        <div style={{
          height: "8px",
          background: "rgba(245,242,235,0.08)",
          borderRadius: "10px", overflow: "hidden",
        }}>
          <div style={{
            height: "100%",
            width: `${pct * 100}%`,
            background: `linear-gradient(90deg, ${C.sky}, ${barColor(pct)})`,
            borderRadius: "10px",
            transition: "all 0.4s ease",
          }} />
        </div>
      </div>

      {monthlyTotal > 0 && (
        <div style={{ fontSize: "13px", color: "rgba(245,242,235,0.55)", fontStyle: "italic" }}>
          {monthlyTotal >= goal
            ? `✨ You've hit your ${fmt(goal)}/mo goal. That changes things.`
            : `At this pace, you reach your ${fmt(goal)}/mo goal in ~${exitMonths} month${exitMonths !== 1 ? "s" : ""}.`}
        </div>
      )}
    </div>
  );
}

function SliderCard({ item, color, isOpen, onToggleTip, onUpdate }) {
  const revenue = item.volume * item.price;
  const pct = item.max > 0 ? item.volume / item.max : 0;

  return (
    <div style={{
      background: isOpen ? "rgba(104,46,102,0.18)" : "rgba(245,242,235,0.09)",
      border: `1px solid ${isOpen ? color + "50" : color + "20"}`,
      borderLeft: `3px solid ${color}`,
      borderRadius: "16px", padding: "18px 22px",
      transition: "all 0.25s",
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>

        {/* Emoji */}
        <div style={{ fontSize: "26px", lineHeight: "1", flexShrink: 0, marginTop: "3px" }}>
          {item.emoji}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>

          {/* Name + Revenue row */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            alignItems: "flex-start", flexWrap: "wrap", gap: "8px",
            marginBottom: "8px",
          }}>
            <div>
              <div style={{ fontSize: "15px", fontWeight: "600", color: C.cream, marginBottom: "6px" }}>
                {item.name}
              </div>

              {/* Editable price */}
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ color: C.gold, fontSize: "13px", fontWeight: "600" }}>$</span>
                <PriceInput
                  value={item.price}
                  onChange={(val) => onUpdate(item.id, "price", val)}
                  style={{
                    width: "74px",
                    background: "rgba(212,175,54,0.1)",
                    border: "1px solid rgba(212,175,54,0.3)",
                    borderRadius: "6px",
                    color: C.gold, fontFamily: "inherit",
                    fontSize: "13px", padding: "3px 8px",
                    outline: "none",
                  }}
                />
                <span style={{ fontSize: "11px", color: "rgba(245,242,235,0.35)" }}>
                  {item.priceUnit}
                </span>
              </div>
            </div>

            {/* Monthly revenue */}
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: "22px", fontWeight: "300", color: C.pink, transition: "all 0.3s" }}>
                {fmt(revenue)}
              </div>
              <div style={{ fontSize: "11px", color: "rgba(245,242,235,0.35)" }}>/month</div>
            </div>
          </div>

          {/* Slider */}
          <input
            type="range"
            min={0}
            max={item.max}
            value={item.volume}
            onChange={(e) => onUpdate(item.id, "volume", Number(e.target.value))}
            style={{
              width: "100%", appearance: "none", WebkitAppearance: "none",
              height: "4px", borderRadius: "10px", outline: "none",
              background: `linear-gradient(90deg, ${color} ${pct * 100}%, rgba(245,242,235,0.1) ${pct * 100}%)`,
              cursor: "pointer",
            }}
          />

          {/* Slider labels */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            marginTop: "5px", fontSize: "11px",
            color: "rgba(245,242,235,0.3)",
          }}>
            <span>0</span>
            <span style={{ color: "rgba(245,242,235,0.55)" }}>
              {item.volume} {item.unit}
            </span>
            <span>{item.max}</span>
          </div>

          {/* Tip toggle */}
          <button
            onClick={onToggleTip}
            style={{
              background: "none", border: "none",
              color: isOpen ? C.sky : "rgba(163,197,224,0.4)",
              fontSize: "11px", fontFamily: "inherit",
              cursor: "pointer", padding: "6px 0 0",
              letterSpacing: "0.5px", transition: "color 0.2s",
            }}
          >
            {isOpen ? "▲ hide tip" : "▼ ai tip"}
          </button>

          {/* Expanded tip */}
          {isOpen && (
            <div style={{
              marginTop: "10px", padding: "12px 14px",
              background: "rgba(163,197,224,0.07)",
              borderRadius: "10px",
              borderLeft: `2px solid ${C.sky}`,
            }}>
              <div style={{ fontSize: "13px", color: "rgba(245,242,235,0.65)", lineHeight: "1.6" }}>
                🤖 {item.tip}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RevenueMix({ items, total }) {
  return (
    <div style={{ marginTop: "28px" }}>
      <div style={{
        fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase",
        color: "rgba(245,242,235,0.35)", marginBottom: "12px", textAlign: "center",
      }}>
        Revenue Mix
      </div>

      {/* Stacked bar */}
      <div style={{
        height: "12px", borderRadius: "10px",
        overflow: "hidden", display: "flex", gap: "2px",
      }}>
        {items.map((item, idx) => {
          const rev = item.volume * item.price;
          const pct = total > 0 ? (rev / total) * 100 : 0;
          return pct > 0 ? (
            <div
              key={item.id}
              title={`${item.name}: ${fmt(rev)}/mo`}
              style={{
                width: `${pct}%`,
                background: STREAM_COLORS[idx % STREAM_COLORS.length],
                transition: "all 0.4s ease",
                borderRadius: "3px",
              }}
            />
          ) : null;
        })}
      </div>

      {/* Legend */}
      <div style={{
        display: "flex", flexWrap: "wrap", gap: "14px",
        marginTop: "14px", justifyContent: "center",
      }}>
        {items.map((item, idx) => {
          const rev = item.volume * item.price;
          const pct = total > 0 ? Math.round((rev / total) * 100) : 0;
          return rev > 0 ? (
            <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px" }}>
              <div style={{
                width: "8px", height: "8px", borderRadius: "50%",
                background: STREAM_COLORS[idx % STREAM_COLORS.length],
                flexShrink: 0,
              }} />
              <span style={{ color: "rgba(245,242,235,0.5)" }}>
                {item.name} <span style={{ color: "rgba(245,242,235,0.3)" }}>({pct}%)</span>
              </span>
            </div>
          ) : null;
        })}
      </div>
    </div>
  );
}
