
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "jarvis";
  text: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "jarvis",
      text: "Olá! Eu sou o JARVIS. Estou pronto para conversar com você. Como posso ajudar?"
    }
  ]);

  const [input, setInput] = useState("");

  function sendMessage() {
    const text = input.trim();

    if (!text) return;

    setMessages((current) => [
      ...current,
      { role: "user", text }
    ]);

    setInput("");
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b14",
      color: "white",
      fontFamily: "Arial, sans-serif",
      display: "flex",
      flexDirection: "column",
      padding: "20px",
      maxWidth: "800px",
      margin: "auto"
    }}>
      <header style={{
        textAlign: "center",
        padding: "20px"
      }}>
        <h1 style={{
          color: "#55caff",
          letterSpacing: "8px",
          fontSize: "32px"
        }}>
          JARVIS
        </h1>
        <p style={{ color: "#8794aa" }}>
          Seu assistente pessoal
        </p>
        <div style={{ color: "#55caff", fontSize: "13px" }}>
          ● SISTEMA ONLINE
        </div>
      </header>

      <section style={{
        flex: 1,
        padding: "15px 0",
        display: "flex",
        flexDirection: "column",
        gap: "15px"
      }}>
        {messages.map((message, index) => (
          <div key={index} style={{
            alignSelf: message.role === "user"
              ? "flex-end"
              : "flex-start",
            background: message.role === "user"
              ? "#16415b"
              : "#111827",
            border: "1px solid #26364d",
            borderRadius: "15px",
            padding: "15px",
            maxWidth: "85%",
            lineHeight: 1.5,
            overflowWrap: "anywhere"
          }}>
            <div style={{
              color: "#55caff",
              fontSize: "12px",
              marginBottom: "6px"
            }}>
              {message.role === "user" ? "VOCÊ" : "JARVIS"}
            </div>
            {message.text}
          </div>
        ))}
      </section>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          sendMessage();
        }}
        style={{
          display: "flex",
          gap: "10px",
          padding: "15px 0"
        }}
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Digite sua mensagem..."
          style={{
            flex: 1,
            minWidth: 0,
            padding: "15px",
            borderRadius: "12px",
            border: "1px solid #26364d",
            background: "#111827",
            color: "white",
            outline: "none"
          }}
        />

        <button
          type="submit"
          style={{
            background: "#55caff",
            color: "#080b14",
            border: "none",
            borderRadius: "12px",
            padding: "0 18px",
            fontWeight: "bold"
          }}
        >
          Enviar
        </button>
      </form>

      <footer style={{
        textAlign: "center",
        color: "#65738a",
        fontSize: "11px",
        padding: "10px"
      }}>
        JARVIS • VERSÃO INICIAL
      </footer>
    </main>
  );
}
