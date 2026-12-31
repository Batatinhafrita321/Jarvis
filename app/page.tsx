
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b14",
      color: "#ffffff",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial, sans-serif",
      padding: "24px"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "500px",
        textAlign: "center"
      }}>
        <div style={{
          fontSize: "64px",
          marginBottom: "15px"
        }}>
          ◉
        </div>

        <h1 style={{
          fontSize: "38px",
          letterSpacing: "8px",
          color: "#55caff"
        }}>
          JARVIS
        </h1>

        <p style={{
          color: "#8794aa",
          fontSize: "15px"
        }}>
          Sua inteligência artificial pessoal.
        </p>

        <div style={{
          marginTop: "45px",
          padding: "20px",
          border: "1px solid #26364d",
          borderRadius: "16px",
          background: "#111827"
        }}>
          <p style={{ color: "#55caff" }}>
            Sistema inicializado.
          </p>
          <p style={{ color: "#aab5c5" }}>
            Olá! Eu sou o JARVIS.
            Como posso ajudar você?
          </p>
        </div>
      </div>
    </main>
  );
}
