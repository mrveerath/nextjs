import { WebSocketServer } from "ws";
import { INotification } from "../models/notification.model";
import * as http from "http";

const server = http.createServer();
const wss = new WebSocketServer({ server });

const clients = new Map<string, WebSocket[]>();

wss.on("connection", (ws:any) => {
  console.log("Client connected");

  ws.on("message", (message: any) => {
    const data = JSON.parse(message.toString());
    if (data.type === "subscribe" && data.userId) {
      const userClients = clients.get(data.userId) || [];
      userClients.push(ws);
      clients.set(data.userId, userClients);
    }
  });

  ws.on("close", () => {
    console.log("Client disconnected");
    clients.forEach((userClients, userId) => {
      const updatedClients = userClients.filter((client) => client !== ws);
      if (updatedClients.length > 0) clients.set(userId, updatedClients);
      else clients.delete(userId);
    });
  });
});

export function broadcastNotification(userId: string, notifications: INotification[]) {
  const userClients = clients.get(userId);
  if (userClients) {
    userClients.forEach((client) => {
      if (client.readyState === client.OPEN) {
        client.send(JSON.stringify({ type: "notification-update", payload: notifications }));
      }
    });
  }
}

server.listen(3001, () => console.log("WebSocket server running on port 3001"));