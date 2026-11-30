import { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { auth, provider } from "../firebase-config"
import { AiOutlineLoading } from "react-icons/ai"
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth"
import Cookies from "universal-cookie"
import { Link } from "react-router-dom"
import toast from "react-hot-toast"
import { FaEye, FaEyeSlash } from "react-icons/fa"
const cookies = new Cookies()

function Login({ setIsAuth }) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoadingEmailSignin, setIsLoadingEmailSignin] = useState(false)
    const [isLoadingGoogleSignin, setIsLoadingGoogleSignin] = useState(false)
    const [error, setError] = useState("")
    const [passwordHidden, setPasswordHidden] = useState(true)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoadingEmailSignin(true)
        setError("")

        try {
            const userRef = await signInWithEmailAndPassword(auth, email, password)
            console.log(userRef)
            cookies.set("auth-token", userRef.user.refreshToken)
            setEmail("")
            setPassword("")
            setIsAuth(cookies.get("auth-token"))
            toast.success("Logged In Successfully")
        } catch (err) {
            console.error(err)
            setError(err.message)
            toast.error("Try Again")
        } finally {
            setIsLoadingEmailSignin(false)
        }

    }
    const googleAuth = async (e) => {
        e.preventDefault()
        setIsLoadingGoogleSignin(true)
        setError("")

        try {
            const userRef = await signInWithPopup(auth, provider)
            cookies.set("auth-token", userRef.user.refreshToken)
            setEmail("")
            setPassword("")
            setIsAuth(cookies.get("auth-token"))
            toast.success("Logged In Successfully")
        } catch (err) {
            console.error(err)
            setError(err.message)
            toast.error("Try Again")
        } finally {
            setIsLoadingGoogleSignin(false)
        }

    }

    const toggleHidden = () => {
        setPasswordHidden(!passwordHidden)
    }

    return (
        <form onSubmit={handleSubmit} className="form">
            <p className="text-center m-5 text-2xl font-bold">Login</p>

            <input
                type="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="loginInput p-2"
                required
            />
            <div className="loginInput flex items-center">
                <input
                    type={passwordHidden ? "password" : "text"}
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    className="flex-1 bg-none outline-none p-2"
                    required
                />
                {passwordHidden
                    ? <FaEyeSlash className="m-2" onClick={toggleHidden} />
                    : <FaEye className="m-2" onClick={toggleHidden} />
                }
            </div>

            <p className="text-sm m-2 text-center mb-3">Don't have an account? <Link to="/signup" className="text-blue-400 underline">Signup</Link></p>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button disabled={isLoadingEmailSignin} type="submit" className="loginBtn">
                {
                    isLoadingEmailSignin
                        ? "Logging In..."
                        : "Log Into Existing Account"
                }
            </button>

            <div className="flex items-center my-4">
                <span className="sideLines"></span>
                <span>OR</span>
                <span className="sideLines"></span>
            </div>

            <button disabled={isLoadingGoogleSignin} type="button" onClick={googleAuth} className="googleLoginBtnContainer">
                {
                    isLoadingGoogleSignin
                        ? <span className="googleLoginBtn"><AiOutlineLoading className="animate-spin" /> Loging You In...</span>
                        : <span className="googleLoginBtn">Login with Google < FcGoogle /></span>
                }
            </button>
        </form>
    )
}

export default Login
