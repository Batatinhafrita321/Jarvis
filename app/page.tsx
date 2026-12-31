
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
  const pendingResponse = useRef("");
  const manuallyStopped = useRef(false);

  function testVoice() {
    const synth = window.speechSynthesis;

    if (!synth) {
      setStatus("Áudio não disponível");
      return;
    }

    synth.cancel();
    synth.resume();

    const message = new SpeechSynthesisUtterance(
      "Olá! Aqui é o JARVIS. Estou testando minha voz."
    );

    message.lang = "pt-BR";
    message.rate = 1;
    message.volume = 1;

    message.onstart = () => setStatus("Teste de voz iniciado...");
    message.onend = () => setStatus("Teste de voz concluído");
    message.onerror = (event) =>
      setStatus("Falha no teste de voz: " + event.error);

    synth.speak(message);
  }

  function speak(text: string) {
    const synth = window.speechSynthesis;

    if (!synth || !text.trim()) {
      setStatus("Resposta de áudio indisponível");
      return;
    }

    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text.trim());

    utterance.lang = "pt-BR";
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      setStatus("JARVIS está falando...");
    };

    utterance.onend = () => {
      setStatus("Pronto para conversar");
    };

    utterance.onerror = (event) => {
      setStatus("Falha na voz: " + event.error);
    };

    synth.resume();
    synth.speak(utterance);

    window.setTimeout(() => {
      if (!synth.speaking && !synth.pending) {
        setStatus(
          "O Safari não iniciou o áudio. Toque em TESTAR VOZ."
        );
      }
    }, 1500);
  }

  function stopListening() {
    manuallyStopped.current = true;
    pendingResponse.current = "";

    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }

    setListening(false);
    setStatus("Microfone desligado");
  }

  function startListening() {
    const Recognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!Recognition) {
      setStatus("Reconhecimento não disponível");
      return;
    }

    if (recognitionRef.current) return;

    manuallyStopped.current = false;
    pendingResponse.current = "";

    const recognition = new Recognition();

    recognition.lang = "pt-BR";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setListening(true);
      setStatus("Estou ouvindo...");
    };

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;

      setTranscript(text);

      pendingResponse.current =
        "Olá! Eu ouvi você. Meu sistema de inteligência artificial ainda está sendo conectado. Em breve poderemos conversar de verdade.";

      setStatus("Encerrando microfone...");
    };

    recognition.onerror = (event: any) => {
      if (event.error !== "aborted") {
        setStatus("Erro no microfone: " + event.error);
      }
    };

    recognition.onend = () => {
      if (recognitionRef.current === recognition) {
        recognitionRef.current = null;
      }

      setListening(false);

      if (manuallyStopped.current) {
        setStatus("Microfone desligado");
        return;
      }

      const response = pendingResponse.current;
      pendingResponse.current = "";

      if (response) {
        setStatus("Preparando voz...");

        window.setTimeout(() => {
          speak(response);
        }, 1200);
      } else {
        setStatus("Pronto para conversar");
      }
    };

    try {
      recognition.start();
    } catch {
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
        boxShadow: listening
          ? "0 0 35px #168bcf"
          : "0 0 15px #16415b"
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

      <button
        onClick={testVoice}
        style={{
          background: "#55caff",
          color: "#080b14",
          border: "none",
          borderRadius: "15px",
          padding: "15px 25px",
          fontSize: "16px",
          fontWeight: "bold",
          marginTop: "20px"
        }}
      >
        🔊 TESTAR VOZ DO JARVIS
      </button>

      <p style={{
        color: "#65738a",
        fontSize: "12px",
        marginTop: "35px"
      }}>
        JARVIS • SISTEMA DE VOZ EXPERIMENTAL
      </p>
    </main>
  );
}
