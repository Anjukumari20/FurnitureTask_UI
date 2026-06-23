export default function Loader({ label = "Loading..." }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "60px 0" }}>
      <div
        style={{
          width: 32,
          height: 32,
          border: "3px solid var(--border)",
          borderTopColor: "var(--navy)",
          borderRadius: "50%",
          animation: "spin 0.7s linear infinite",
        }}
      />
      <span className="text-muted">{label}</span>
    </div>
  );
}
