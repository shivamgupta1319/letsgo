const io = require('socket.io-client');
const axios = require('axios');

async function testChat() {
    try {
        // 1. Login to get Token
        const loginRes = await axios.post('http://localhost:3000/auth/login', {
            phone: '9876543210',
            pin: '1234'
        });
        const token = loginRes.data.access_token;
        const userId = loginRes.data.user.id;
        console.log('Login successful, Token:', token.substring(0, 20) + '...');

        // 2. Create Ride if needed (or use existing) provided ride_id
        // Let's use a dummy ride ID for testing socket connection, or fetch one.
        // Ideally we create one, but for brevity, we assume the one from previous test exists or we create new.
        // Use the ride ID from previous search log: 3433c696-392d-4da1-8313-f498dd749ab6
        const rideId = '3433c696-392d-4da1-8313-f498dd749ab6';

        // 3. Connect Socket
        const socket = io('http://localhost:3000', {
            extraHeaders: {
                Authorization: `Bearer ${token}`
            }
        });

        socket.on('connect', () => {
            console.log('Socket connected:', socket.id);

            // 4. Join Ride Room
            socket.emit('joinRide', rideId);

            // 5. Send Message
            socket.emit('sendMessage', {
                ride_id: rideId,
                content: 'Hello from verification script!'
            });
        });

        socket.on(`ride_${rideId}`, (message) => {
            console.log('Received message:', message);
            if (message.content === 'Hello from verification script!') {
                console.log('Verification PASSED');
                process.exit(0);
            }
        });

        socket.on('error', (err) => {
            console.error('Socket Error:', err);
        });

        socket.on('disconnect', () => {
            console.log('Socket disconnected');
        });

        // Timeout
        setTimeout(() => {
            console.log('Timeout waiting for message');
            process.exit(1);
        }, 5000);

    } catch (error) {
        console.error('Test failed:', error.message);
        process.exit(1);
    }
}

testChat();
