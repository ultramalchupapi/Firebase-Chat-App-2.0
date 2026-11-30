import {useState } from "react"
import Chat from "../components/Chat"
import RoomInput from "../components/RoomInput"

function ChatRoom() {
  const [room, setRoom] = useState(()=>{
    const savedRoom = JSON.parse(localStorage.getItem("room"))
    return typeof savedRoom === "string" ? savedRoom : ""
  })
  

  if(room){
    return <Chat room={room} setRoom={setRoom} />
  }

  return (
    <RoomInput setRoom={setRoom}/>
  )
}

export default ChatRoom
