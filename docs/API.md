# LetsGO API Documentation

This documentation provides details on the backend API endpoints for the LetsGO application.
Base URL: `http://localhost:3000` (or your deployed URL)

## Authentication

All endpoints except `/auth/*` and `GET /uploads/*` require a Bearer Token.
Header: `Authorization: Bearer <access_token>`

### 1. Signup (Register)
**Endpoint:** `POST /auth/signup`
**Description:** Register a new user with phone number and PIN.
**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "pin": "1234" // 4-digit PIN
}
```
**Response (201 Created):**
```json
{
  "id": "uuid...",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "created_at": "..."
}
```

### 2. Login
**Endpoint:** `POST /auth/login`
**Description:** Authenticate using phone and PIN.
**Body:**
```json
{
  "phone": "9876543210",
  "pin": "1234"
}
```
**Response (201 Created):**
```json
{
  "access_token": "jwt_token_string",
  "user": {
    "id": "uuid...",
    "...": "..."
  }
}
```

---

## User Profile

### 3. Get User Profile
**Endpoint:** `GET /user/profile`
**Headers:** `Authorization: Bearer <token>`
**Response (200 OK):**
```json
{
  "id": "uuid...",
  "name": "John Doe",
  "phone": "9876543210",
  "profile_pic": "url_or_null",
  "upi_qr_code": "/uploads/filename.ext" // Relative path
}
```

### 4. Update Profile
**Endpoint:** `PATCH /user/profile`
**Headers:** `Authorization: Bearer <token>`
**Body:** (Partial update allowed)
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```
**Response (200 OK):** (Updated user object)

### 5. Upload QR Code
**Endpoint:** `POST /user/upload-qr`
**Headers:** 
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`
**Body (Form Data):**
- `file`: (Binary file)
**Response (201 Created):** (Updated user object with `upi_qr_code` path)

---

## Ride Management

### 6. Offer a Ride (Driver)
**Endpoint:** `POST /ride/offer`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```json
{
  "source_lat": 12.9716,
  "source_long": 77.5946,
  "dest_lat": 12.2958,
  "dest_long": 76.6394,
  "departure_time": "2026-02-01T10:00:00Z", // ISO Date
  "seats_available": 3,
  "price_per_seat": 500,
  "recurrence_rule": null // Optional
}
```
**Response (201 Created):**
```json
{
  "id": "ride_uuid",
  "driver_id": "user_uuid",
  "...": "..."
}
```

### 7. Search Rides (Passenger)
**Endpoint:** `GET /ride/search`
**Query Parameters:**
- `source_lat` (Optional)
- `source_long` (Optional)
...
**Example:** `/ride/search?source_lat=12.97&source_long=77.59`
**Response (200 OK):**
```json
[
  {
    "id": "ride_uuid",
    "driver": { "name": "Driver Name", ... },
    "seats_available": 3,
    "price_per_seat": "500",
    ...
  }
]
```

### 8. Request a Ride (Passenger)
**Endpoint:** `POST /ride/request`
**Body:**
```json
{
  "ride_offer_id": "ride_uuid",
  "seats": 1
}
```
**Response (201 Created):**
```json
{
  "id": "request_uuid",
  "status": "pending",
  ...
}
```

---

## Chat Module

### 9. Get Chat History
**Endpoint:** `GET /chat/history/:rideId`
**Headers:** `Authorization: Bearer <token>`
**Response (200 OK):**
```json
[
  {
    "id": "msg_uuid",
    "content": "Hello",
    "sender": { "id": "...", "name": "..." },
    "created_at": "..."
  }
]
```

### 10. Real-time Chat (Socket.io)
**Library:** `socket.io-client`
**Connection:** `ws://localhost:3000`
**Headers/Auth:**
Pass token in extraHeaders or query (current implementation checks `handshake.headers.authorization`).

**Events:**
- **Join Room:**
  - Emit: `joinRide`
  - Payload: `rideId` (string)
- **Send Message:**
  - Emit: `sendMessage`
  - Payload: `{ "ride_id": "uuid", "content": "Hello" }`
- **Receive Message:**
  - Listen: `ride_<rideId>`
  - Payload: Message object (same as history item)

---

## Notifications

### 11. Get Notifications
**Endpoint:** `GET /notifications`
**Headers:** `Authorization: Bearer <token>`
**Response (200 OK):**
```json
[
  {
    "id": "notif_uuid",
    "type": "ride_request",
    "message": "New ride request",
    "is_read": false
  }
]
```

### 12. Mark as Read
**Endpoint:** `PATCH /notifications/:id/read`
**Response:** 200 OK

---

## Rating System

### 13. Rate User
**Endpoint:** `POST /rating`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```json
{
  "ride_id": "ride_uuid",
  "reviewee_id": "target_user_uuid",
  "stars": 5, // 1-5
  "comment": "Good ride"
}
```
**Response (201 Created):** (Rating object)

### 14. Get User Rating
**Endpoint:** `GET /rating/:userId`
**Response (200 OK):**
```json
{
  "average_rating": 4.5
}
```
