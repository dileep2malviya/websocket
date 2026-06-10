import http from 'http';
import fs from 'fs/promises';
import path from 'path';
import {WebSocketServer} from 'ws';
import 'dotenv/config';
import {redisPublish,redisSubscribe} from './connection.js'
import { channel } from 'diagnostics_channel';

const PORT = process.env.PORT || 9000;

const channel_name='ws_message'

redisSubscribe.subscribe(channel_name)
redisSubscribe.on('message',(channel,message) => {
    if(channel === channel_name){
        wsSocketServer.clients.forEach((client)=>{
            client.send(JSON.stringify({ message: JSON.parse(message) }));
        })
    }
})

const httpserver = http.createServer(async (req, res) => {
    const readFile = fs.readFile(path.resolve('./index.html'), 'utf-8')
    res.setHeader('Content-Type', 'text/html');
    res.writeHead(200);
    res.end( await readFile);
})

const wsSocketServer = new WebSocketServer({ server:httpserver });

wsSocketServer.on('connection', (webSocket) => {
    console.log('New client connected');
    webSocket.on('message', async(message) => {
        console.log(`Received message: ${message}`);
        await redisPublish.publish(channel_name,message)
    })
});

httpserver.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});