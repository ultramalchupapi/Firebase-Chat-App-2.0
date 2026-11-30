import { Navigate, Route, Routes } from "react-router-dom"
import ChatRoom from "./pages/ChatRoom"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import { Toaster } from "react-hot-toast"
import { useAuthContext } from "./useContext/useAuthContext"

function App() {
  const { isAuth, setIsAuth } = useAuthContext();

  return (
    <div className="flex h-screen bg-gray-100">
      <Toaster
      position="top-center"
      reverseOrder={true}
      />
      <Routes>
        <Route path="/" element={isAuth ? <ChatRoom setIsAuth={setIsAuth}/> : <Navigate to="/signup"/>}/>
        <Route path="/signup" element={isAuth ? <Navigate to="/"/> : <Signup setIsAuth={setIsAuth} />}/>
        <Route path="/login" element={isAuth ? <Navigate to="/"/> : <Login setIsAuth={setIsAuth}/>}/>
      </Routes>
    </div>
  )
}

export default App
