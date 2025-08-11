"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.broadcastNotification = broadcastNotification;
var ws_1 = require("ws");
var http = require("http");
var server = http.createServer();
var wss = new ws_1.WebSocketServer({ server: server });
var clients = new Map();
wss.on("connection", function (ws) {
    console.log("Client connected");
    ws.on("message", function (message) {
        var data = JSON.parse(message.toString());
        if (data.type === "subscribe" && data.userId) {
            var userClients = clients.get(data.userId) || [];
            userClients.push(ws);
            clients.set(data.userId, userClients);
        }
    });
    ws.on("close", function () {
        console.log("Client disconnected");
        clients.forEach(function (userClients, userId) {
            var updatedClients = userClients.filter(function (client) { return client !== ws; });
            if (updatedClients.length > 0)
                clients.set(userId, updatedClients);
            else
                clients.delete(userId);
        });
    });
});
function broadcastNotification(userId, notifications) {
    var userClients = clients.get(userId);
    if (userClients) {
        userClients.forEach(function (client) {
            if (client.readyState === client.OPEN) {
                client.send(JSON.stringify({ type: "notification-update", payload: notifications }));
            }
        });
    }
}
server.listen(3001, function () { return console.log("WebSocket server running on port 3001"); });
