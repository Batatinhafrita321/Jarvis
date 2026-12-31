
"use client";

import { useRef, useState } from "react";

declare global {
  interface Window {
    SpeechRecognition?: any;
    webkitSpeechRecognition?: any;
  }
}

export default function Home() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState("Pronto para conversar");

  const recognitionRef = useRef<any>(null);
  const activeRef = useRef(false);

  function stopListening() {
    activeRef.current = false;

    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }

    setListening(false);
    setStatus("Microfone desligado");
  }

  function speak(text: string) {
    const synth = window.speechSynthesis;

    if (!synth) {
      setStatus("Áudio não disponível");
      return;
    }

    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 1;
    utterance.pitch = 0.9;
    utterance.volume = 1;

    utterance.onstart = () => {
      setStatus("JARVIS está falando...");
    };

    utterance.onend = () => {
      setStatus("Pronto para conversar");
    };

    utterance.onerror = () => {
      setStatus("Não foi possível reproduzir a voz");
    };

    synth.speak(utterance);
  }

  function startListening() {
    const Recognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!Recognition) {
      setStatus("Reconhecimento não disponível neste navegador");
      return;
    }

    if (activeRef.current) return;

    const recognition = new Recognition();

    recognition.lang = "pt-BR";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognitionRef.current = recognition;
    activeRef.current = true;

    recognition.onstart = () => {
      if (!activeRef.current) return;
      setListening(true);
      setStatus("Estou ouvindo...");
    };

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;

      setTranscript(text);

      activeRef.current = false;
      setListening(false);
      setStatus("Preparando resposta...");

      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }

      speak(
        "Entendi o que você disse. Meu sistema de inteligência artificial ainda está sendo conectado."
      );
    };

    recognition.onerror = (event: any) => {
      activeRef.current = false;
      setListening(false);

      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }

      if (event.error !== "aborted") {
        setStatus("Erro no microfone: " + event.error);
      }
    };

    recognition.onend = () => {
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }

      if (activeRef.current) {
        activeRef.current = false;
        setListening(false);
        setStatus("Escuta encerrada");
      }
    };

    try {
      recognition.start();
    } catch {
      activeRef.current = false;
      recognitionRef.current = null;
      setListening(false);
      setStatus("Não foi possível iniciar o microfone");
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#080b14",
      color: "white",
      fontFamily: "Arial, sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "25px",
      textAlign: "center"
    }}>
      <h1 style={{
        color: "#55caff",
        letterSpacing: "9px",
        fontSize: "36px"
      }}>
        JARVIS
      </h1>

      <p style={{ color: "#8794aa" }}>
        Seu assistente pessoal
      </p>

      <div style={{
        width: "180px",
        height: "180px",
        borderRadius: "50%",
        border: "2px solid #55caff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "35px",
        boxShadow: listening ? "0 0 35px #168bcf" : "0 0 15px #16415b"
      }}>
        <span style={{ fontSize: "65px", color: "#55caff" }}>
          {listening ? "🎙️" : "◉"}
        </span>
      </div>

      <p style={{ color: "#55caff" }}>
        ● {status}
      </p>

      {transcript && (
        <div style={{
          width: "100%",
          maxWidth: "450px",
          padding: "18px",
          margin: "20px 0",
          background: "#111827",
          border: "1px solid #26364d",
          borderRadius: "15px"
        }}>
          <p style={{ color: "#55caff", fontSize: "12px" }}>
            VOCÊ DISSE
          </p>
          {transcript}
        </div>
      )}

      {!listening ? (
        <button onClick={startListening} style={{
          background: "#55caff",
          color: "#080b14",
          border: "none",
          borderRadius: "15px",
          padding: "18px 30px",
          fontSize: "16px",
          fontWeight: "bold"
        }}>
          🎙️ FALAR COM JARVIS
        </button>
      ) : (
        <button onClick={stopListening} style={{
          background: "#b83245",
          color: "white",
          border: "none",
          borderRadius: "15px",
          padding: "18px 30px",
          fontSize: "16px",
          fontWeight: "bold"
        }}>
          ■ PARAR MICROFONE
        </button>
      )}
    </main>
  );
}
