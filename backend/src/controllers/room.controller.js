import  bcrypt from "bcrypt"
import { db } from "../database/client.js"
import { tables } from "../database/schema.js"


async function createRoom(req, res) {
    const { roomName, roomPassword } = req.body
    // Hash the room password
    const hashedPassword = await bcrypt.hash(roomPassword, 10)
    // A room id is created on insert to database by database itself
    const result = await db.insert(tables.room).values({
        roomName: roomName,
        roomPassword: hashedPassword,
    }).returning({ roomId: tables.room.roomId, roomName: tables.room.roomName})
    
    const [createdRoom] = result // using array destructuring - same as: createdRoom = result[0]
    
    return res.status(201).json({
        status: "success",
        message: "Room created successfully",
        roomId: createdRoom.roomId,
        roomName: createdRoom.roomName
    })
}


export { createRoom }