import { useRef, useState } from "react"
import { FaArrowRight, FaRegTrashAlt } from "react-icons/fa"
import { LuDoorOpen } from "react-icons/lu"
import Navbar from "./Navbar"

function RoomInput({ setRoom }) {
    const roomInput = useRef()
    const [recents, setRecents] = useState(JSON.parse(localStorage.getItem("recents")) || [])

    const deleteRecent = (id) => {
        const newRecentList = recents.filter((recent) => recent.id !== id)
        localStorage.setItem("recents", JSON.stringify(newRecentList) )
        setRecents(newRecentList)
    }


    return (
        <>
            <form className="flex flex-col m-auto max-w-md w-full rounded-lg shadow-md bg-white p-6">
                <Navbar/>

                <LuDoorOpen className="size-30  border-gray-200 opacity-50 mx-auto my-5" />
                <p className="text-center mb-7 text-gray-700 text-sm opacity-70">Enter A Room And Join Chat</p>

                <div className="flex flex-row p-1 border rounded-4xl border-gray-300 mb-5 h-fit">
                    <input
                        type="text"
                        placeholder="Enter Room Name..."
                        ref={roomInput}
                        maxLength={30}
                        className="flex-1 px-2 rounded-lg outline-none"
                    />
                    <button
                        type="submit"
                        onClick={(e) => {
                            e.preventDefault()
                            const roomName = roomInput.current.value.toLowerCase().trim()
                            if (!roomName) return
                            setRoom(roomName)
                            const updatedRecents = [
                                { roomName, id: crypto.randomUUID() },
                                ...recents.filter((room) => room.roomName !== roomName),
                            ].slice(0, 5)
                            setRecents(updatedRecents)
                            localStorage.setItem("recents", JSON.stringify(updatedRecents))
                            localStorage.setItem("room", JSON.stringify(roomName))
                        }}
                        className="bg-blue-500 text-white rounded-4xl p-2 cursor-pointer hover:bg-blue-400 duration-100 ease-in h-full"
                    ><FaArrowRight/></button>
                </div>

                <div className="mb-3 ">
                    {recents.length > 0 && <h1 className="text-2xl my-2 border-t border-gray-200 text-gray-700 pt-3">Recents</h1>}
                    <div className="flex flex-row overflow-x-scroll scrollbar-none">
                        {recents && (
                            recents.map((recent) => (
                                <div 
                                    className="flex gap-2 items-center cursor-pointer border mb-3 mx-1 text-gray-700 text-xs border-gray-400 rounded-3xl hover:bg-gray-950 hover:text-white duration-150 ease-in"
                                    key={recent.id}
                                    >
                                    <button
                                        
                                        type="button"
                                        className="cursor-pointer p-2 flex-1 h-full rounded-l-4xl"
                                        onClick={() => {
                                            setRoom(recent.roomName)
                                            localStorage.setItem("room", JSON.stringify(recent.roomName))
                                        }}
                                    >
                                        {recent.roomName}

                                    </button>
                                    <FaRegTrashAlt
                                        className="hover:text-red-400 duration-100 size-3 hover:translate-y-[-2px] mr-2"
                                        onClick={(e) => {
                                            e.preventDefault()
                                            deleteRecent(recent.id)
                                        }}
                                    />
                                </div>

                            ))
                        )}
                    </div>
                </div>
                
            </form>

        </>
    )
}

export default RoomInput
