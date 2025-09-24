 export default function Home() {
  const items = [
    { id: 1, title: "Shoaib Chat", type: "App", rating: 4.5, color: "#FFCDD2" },
    { id: 2, title: "Shoaib Music", type: "App", rating: 4.0, color: "#C8E6C9" },
    { id: 3, title: "Shoaib Racing", type: "Game", rating: 5.0, color: "#BBDEFB" },
    { id: 4, title: "Shoaib Puzzle", type: "Game", rating: 3.8, color: "#FFF9C4" },
    { id: 5, title: "Shoaib Store", type: "App", rating: 4.2, color: "#D1C4E9" },
    { id: 6, title: "Shoaib Runner", type: "Game", rating: 4.7, color: "#FFECB3" },
  ];

  return (
    <main style={{ fontFamily: "Arial, sans-serif", background: "#f5f5f5", minHeight: "100vh", padding: "20px" }}>
      <h1 style={{ textAlign: "center", color: "#222" }}>Shoaib Play Store (Colorful)</h1>

      <section style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", marginTop: "30px" }}>
        {items.map((app) => (
          <div 
            key={app.id} 
            style={{ background: app.color, padding: "15px", width: "200px", borderRadius: "10px", boxShadow: "0 2px 5px rgba(0,0,0,0.2)", textAlign: "center" }}
          >
            <h3 style={{ marginBottom: "10px", color: "#333" }}>{app.title}</h3>
            <p style={{ margin: "5px 0", color: "#555" }}>{app.type}</p>
            <p style={{ margin: "5px 0", color: "#222" }}>⭐ {app.rating}</p>
            <button style={{ padding: "8px 15px", background: "#0b79d0", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>
              Install
            </button>
          </div>
        ))}
      </section>
    </main>
  );
}
