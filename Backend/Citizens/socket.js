import { Server } from 'socket.io';

export const initSocket = (server) => {
    const io = new Server(server, {
        cors: {
            origin: '*', 
            methods: ['GET', 'POST']
        }
    });

    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        socket.on('joinRoom', (roomId) => {
            socket.join(roomId);
            console.log(`Socket ${socket.id} joined room ${roomId}`);
        });

        
        socket.on('sendMessage', ({ roomId, message ,userId}) => {
            console.log(`Message to room ${roomId}:`, message,userId);

            io.emit('newMessage',{message,userId});
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });

    return io;
};
