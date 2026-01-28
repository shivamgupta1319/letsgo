import { SubscribeMessage, WebSocketGateway, WebSocketServer, OnGatewayConnection, OnGatewayDisconnect, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from '../chat.service';
import { SendMessageDto } from '../dto/chat.dto';
import { JwtService } from '@nestjs/jwt';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private chatService: ChatService,
    private jwtService: JwtService,
  ) { }

  handleConnection(client: Socket) {
    // Validate Token (Simplified: Assume token in query or headers)
    // For now, let's just log. Real implementation needs proper guard or middleware.
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('sendMessage')
  async handleMessage(@ConnectedSocket() client: Socket, @MessageBody() payload: SendMessageDto) {
    // Extract user from token. For checking, we assume payload *MIGHT* have token or we extract from connection.
    // To make it robust without full AuthGuard on Gateway yet:
    // We expect the client to send Authorization header in handshake.

    // For MVP/Demo:
    // Let's assume the user sends sender_id in payload OR (better) we trust the handshake token.
    // Parsing handshake token:
    const token = client.handshake.headers.authorization?.split(' ')[1];
    if (!token) {
      client.emit('error', 'Unauthorized');
      return;
    }

    try {
      const decoded = this.jwtService.verify(token);
      const senderId = decoded.sub; // 'sub' is user id in our text
      const message = await this.chatService.saveMessage(senderId, payload);

      // Broadcast to room (ride_id)
      // Ensure clients join the room.
      // For simplicity now: Broadcast to everyone or just emit back. 
      // Better: client.join(payload.ride_id) in a 'joinRoom' event.

      this.server.emit(`ride_${payload.ride_id}`, message); // Simple event based on ride_id
      return message;
    } catch (e) {
      console.error(e);
      client.emit('error', 'Unauthorized');
    }
  }

  @SubscribeMessage('joinRide')
  handleJoinRide(@ConnectedSocket() client: Socket, @MessageBody() rideId: string) {
    client.join(`ride_${rideId}`); // Join room
    console.log(`Client ${client.id} joined ride_${rideId}`);
  }
}
