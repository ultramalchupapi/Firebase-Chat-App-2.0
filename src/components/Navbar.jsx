import { signOut } from "firebase/auth"
import { BiLogOut } from "react-icons/bi"
import { LuCat } from "react-icons/lu"
import { auth } from "../firebase-config"
import Cookies from "universal-cookie"
import { IoIosArrowBack } from "react-icons/io"
import { useNavigate } from "react-router-dom"
import { useAuthContext } from "../useContext/useAuthContext"
const cookies = new Cookies()

const Navbar = ({ room, setRoom }) => {
    const navigate = useNavigate()
    const {setIsAuth} = useAuthContext()

    const signUserOut = () => {
        try{
           signOut(auth)
            cookies.remove("auth-token")
            setIsAuth(null)
            navigate("/login") 
        }catch(error){
            console.log(error.message)
        }
        
    }
    const backToChatRoomInput = () => {
        localStorage.removeItem("room")
        setRoom("")
    }


    return (
        <nav
            className="flex justify-between  text-gray-800  border-b border-gray-200 p-3"
        >
            {room ?
                (
                    <div className="flex  text-gray-700 items-center ">
                        <IoIosArrowBack className="text-gray-300 cursor-pointer  hover:text-gray-600 duration-150 ease-in size-5" onClick={backToChatRoomInput} />
                        <span className="ml-4">{room[0].toUpperCase() + room.slice(1)}</span>
                    </div>
                ) :
                (
                    <p
                        className="text-2xl flex items-center gap-1 font-bold"
                    >
                        <LuCat /> Meowing 
                    </p>
                )
            }

            <button
                onClick={signUserOut}
                type="button"
                className="flex items-center text-sm gap-2 border border-gray-300 p-2 rounded-4xl hover:bg-red-100 hover:text-red-400 hover:border-red-400 duration-150 ease-in cursor-pointer"
            ><BiLogOut /> Logout</button>
        </nav>
    )
}

export default Navbar
