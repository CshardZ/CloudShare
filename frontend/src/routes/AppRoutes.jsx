import { Routes, Route, Navigate } from "react-router";
import HomePage from "../pages/HomePage";
import RoomPage from "../pages/RoomPage";


export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/room/:roomId" element={<RoomPage />} />
        </Routes>
    );
}