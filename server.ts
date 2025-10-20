import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 3001 });

wss.on("connection", (ws: WebSocket) => {
  console.log("Cliente conectado");

  ws.on("message", (msg: string) => {
    console.log("Mensaje recibido:", msg);
    // Reenviar a todos los clientes
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) client.send(msg);
    });
  });

  ws.on("close", () => console.log("Cliente desconectado"));
});

console.log("Servidor WebSocket corriendo en ws://localhost:3001");
