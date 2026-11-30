import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, where } from "firebase/firestore"
import { auth, db } from "../firebase-config"
import { useEffect, useRef, useState } from "react"
import { IoIosSend } from "react-icons/io"
import toast from "react-hot-toast"
import { FaGhost, FaUser } from "react-icons/fa"
import Navbar from "./Navbar"

const messageRef = collection(db, "messages")

function Chat({ room, setRoom }) {
    const [messages, setMessages] = useState([])
    const [chatInput, setChatInput] = useState("")
    const latestMessage = useRef()



    useEffect(() => {
        if (!room) return

        const q = query(messageRef, where("room", "==", room), orderBy("createdAt", "asc"))

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const newMessages = []
            snapshot.forEach((doc) => {
                newMessages.push({ ...doc.data(), id: doc.id })
            })
            setMessages(newMessages)
        })

        return () => unsubscribe()
    }, [room])

    useEffect(() => {
        latestMessage.current?.scrollIntoView({ "behavior": "smooth" })
    }, [messages])


    const handleSubmit = async (e) => {
        e.preventDefault()

        const text = chatInput.trim()
        const currentUser = auth.currentUser

        if (!text) return
        if (!currentUser) return toast.error("Please Log In To Continue")

        try {
            await addDoc(messageRef, {
                text: text,
                user: currentUser.email,
                uid: currentUser.uid,
                room: room,
                createdAt: serverTimestamp(),
            })

            toast.success("Message sent")
            setChatInput("")
        } catch (error) {
            console.error(error.message)
            toast.error("Failed to send message")
        }

    }



    return (
        <form className="flex flex-col max-h-9/12 h-full max-w-8/12 md:max-w-6/12 xl:max-w-4/12 w-full m-auto bg-white shadow-lg rounded-lg" onSubmit={handleSubmit}>
            <Navbar room={room} setRoom={setRoom}/>
            
            <main className="w-full flex-1 overflow-y-scroll scrollbar-none">
                {
                    messages.length === 0 && (
                        <div className="margin-auto flex-1 h-full opacity-20">
                            <FaGhost className="size-15 text-gray-500 m-auto mt-40 animate-bounce" />
                            <p className="m-auto text-center text-gray-900">No Chats Yet </p>
                            <p className="m-auto text-center text-gray-500 text-xs">Kick Start The Chat</p>      
                        </div>
                    )
                }
                <div className="flex flex-col ">
                    {messages.map((message) => (
                        <p
                            key={message.id}
                            ref={latestMessage}
                            className={`${message.uid === auth.currentUser?.uid ? "self-end" : "self-start"} flex flex-col bg-gray-100 w-fit m-2 overflow-x-hidden h-fit scrollbar-none max-w-xs rounded-lg p-2 text-gray-600`}
                        >
                            {message.text}
                            <span
                                className="flex items-center gap-2 my-2 text-gray-300 text-xs"
                            ><FaUser className="size-3" /> {message.user}</span>
                        </p>
                    ))}
                </div>
            </main>

            <div className="flex items-center border-t border-t-gray-100">
                <input
                    autoFocus
                    placeholder="Type your messag here..."
                    className="p-4 flex-1 outline-none"
                    onChange={(e) => setChatInput(e.target.value)}
                    value={chatInput}
                />
                <button type="submit" className="mr-3 p-3 rounded-full cursor-pointer hover:bg-blue-300 duration-100 hover:translate-y-[-2px] ease-in bg-blue-400 text-white"><IoIosSend /></button>
            </div>

        </form>
    )
}

export default Chat
