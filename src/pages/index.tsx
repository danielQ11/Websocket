import { useEffect, useState, useRef } from "react";

export default function HomePage() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Conectarse al servidor WebSocket
    ws.current = new WebSocket("ws://localhost:3001");

    ws.current.onopen = () => {
      console.log("✅ Conectado al servidor WebSocket");
    };
    ws.current.onmessage = async (event) => {
      let messageText = "";

      // Si el mensaje viene como Blob, lo convertimos a texto
      if (event.data instanceof Blob) {
        messageText = await event.data.text();
      } else {
        messageText = event.data;
      }

      setMessages((prev) => [...prev, messageText]);
    };

    ws.current.onclose = () => {
      console.log("❌ Conexión cerrada");
    };

    // Cerrar la conexión al desmontar el componente
    return () => {
      ws.current?.close();
    };
  }, []);

  // Enviar mensaje
  const sendMessage = () => {
    if (input.trim() === "" || !ws.current) return;
    ws.current.send(input);
    setInput(""); // limpiar input
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">💬 Chat</h1>

      <div className="w-full max-w-md bg-gray-800 rounded-xl p-4 mb-4 h-80 overflow-y-auto">
        {messages.length === 0 ? (
          <p className="text-gray-400 text-center">No hay mensajes aún...</p>
        ) : (
          messages.map((msg, i) => (
            <div key={i} className="p-2 bg-gray-700 rounded-lg my-1">
              {msg}
            </div>
          ))
        )}
      </div>

      <div className="flex w-full max-w-md">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu mensaje..."
          className="flex-1 px-3 py-2 rounded-l-lg text-white "
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700 transition"
        >
          Enviar
        </button>
      </div>
    </div>
  );
}
