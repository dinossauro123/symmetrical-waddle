export default function CardNeymar() {
  const imagens = [
    "https://www.neymarjr.com/pt/futebol",
    "https://www.neymarjr.com/pt/futebol",
    "https://www.neymarjr.com/pt/futebol",
  ];

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      {imagens.map((img, i) => (
        <div
          key={i}
          style={{
            width: "120px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            overflow: "hidden",
            textAlign: "center",
          }}
        >
          <img
            src={img}
            alt="Neymar"
            style={{ width: "100%", height: "140px", objectFit: "cover" }}
          />
          <h4>Neymar</h4>
        </div>
      ))}
    </div>
  );
}