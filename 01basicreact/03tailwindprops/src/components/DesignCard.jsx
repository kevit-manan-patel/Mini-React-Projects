import { useState } from 'react'


function DesignCard({username="King Sukuna"}) {
    console.log(username)
    const [activeTab, setActiveTab] = useState('All');
    const [hoveredCard, setHoveredCard] = useState(null);

  const features = [
    {
      id: 1,
      category: 'Design',
      badge: 'New',
      title: 'Glassmorphic UI System',
      description: 'Clean surfaces with subtle depth, crisp borders, and responsive spacing out of the box.',
      accent: '#6366f1',
    },
    {
      id: 2,
      category: 'Performance',
      badge: 'Fast',
      title: 'Zero-Dependency Setup',
      description: 'Built with pure React state and inline styles so you can drop it into any project instantly.',
      accent: '#10b981',
    },
    {
      id: 3,
      category: 'Workflow',
      badge: 'Pro',
      title: 'Interactive Filtering',
      description: 'Smooth category switching and hover states designed to keep users engaged.',
      accent: '#f59e0b',
    },
  ];

  const filtered = activeTab === 'All' 
    ? features 
    : features.filter((item) => item.category === activeTab);
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top left, #1e1b4b, #0f172a 60%)",
        color: "#f8fafc",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        padding: "64px 24px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
        {/* Hero Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span
            style={{
              display: "inline-block",
              padding: "6px 14px",
              borderRadius: "999px",
              background: "rgba(99, 102, 241, 0.15)",
              border: "1px solid rgba(99, 102, 241, 0.35)",
              color: "#a5b4fc",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.5px",
              marginBottom: "16px",
            }}
          >
            READY FOR PRODUCTION
          </span>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.25rem)",
              fontWeight: 800,
              margin: "0 0 16px 0",
              background: "linear-gradient(to right, #ffffff, #94a3b8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.15,
            }}
          >
            Build faster with {username}
          </h1>

          <p
            style={{
              color: "#94a3b8",
              fontSize: "18px",
              maxWidth: "580px",
              margin: "0 auto 32px auto",
              lineHeight: 1.6,
            }}
          >
            A sleek, self-contained layout ready to drop directly into your
            React application.
          </p>

          {/* Filter Pills */}
          <div
            style={{
              display: "inline-flex",
              gap: "8px",
              background: "rgba(15, 23, 42, 0.6)",
              padding: "6px",
              borderRadius: "12px",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {["All", "Design", "Performance", "Workflow"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                  transition: "all 0.2s ease",
                  background: activeTab === tab ? "#6366f1" : "transparent",
                  color: activeTab === tab ? "#ffffff" : "#94a3b8",
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "24px",
          }}
        >
          {filtered.map((item) => {
            const isHovered = hoveredCard === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: "rgba(30, 41, 59, 0.5)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "20px",
                  padding: "28px",
                  border: `1px solid ${isHovered ? item.accent : "rgba(255, 255, 255, 0.08)"}`,
                  transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                  boxShadow: isHovered
                    ? `0 20px 40px -15px ${item.accent}40`
                    : "0 10px 30px -15px rgba(0,0,0,0.5)",
                  transition: "all 0.25s ease",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "20px",
                    }}
                  >
                    <span
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "10px",
                        background: `${item.accent}20`,
                        border: `1px solid ${item.accent}50`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: item.accent,
                        fontWeight: 700,
                      }}
                    >
                      0{item.id}
                    </span>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        padding: "4px 10px",
                        borderRadius: "999px",
                        background: "rgba(255,255,255,0.06)",
                        color: "#cbd5e1",
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      margin: "0 0 10px 0",
                      color: "#f1f5f9",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "15px",
                      color: "#94a3b8",
                      lineHeight: 1.6,
                      margin: "0 0 24px 0",
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                <button
                  onClick={() => alert(`Selected: ${item.title}`)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    background: isHovered
                      ? item.accent
                      : "rgba(255,255,255,0.04)",
                    color: "#ffffff",
                    fontWeight: 600,
                    fontSize: "14px",
                    cursor: "pointer",
                    transition: "background 0.2s ease",
                  }}
                >
                  Explore Feature →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default DesignCard;
