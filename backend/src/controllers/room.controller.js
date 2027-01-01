import  bcrypt from "bcrypt"
import { eq } from "drizzle-orm"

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

async function getRoom(req, res) {
    // NOTE: roomId to check should match exactly UUID format - otherwise query will raise error
    const { roomId } = req.params;
    // Find room details by roomId
    const result = await db.select({ 
        roomId: tables.room.roomId,
        roomName: tables.room.roomName 
    }).from(tables.room).where(
        eq(tables.room.roomId, roomId)
    )
    // Check if found
    const [ roomDetails ] = result
    if(!roomDetails) {
        return res.status(404).json({
            status: "failed",
            message: "Room not found",
        })
    } else {
        return res.status(200).json({
            status: "success",
            message: "Room found",
            roomId: roomDetails.roomId,
            roomName: roomDetails.roomName
        })
    }
}

export { createRoom, getRoom }