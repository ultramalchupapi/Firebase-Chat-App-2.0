import { useState } from "react"
import { FcGoogle } from "react-icons/fc"
import { auth, provider } from "../firebase-config"
import { AiOutlineLoading } from "react-icons/ai"
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth"
import Cookies from "universal-cookie"
import { Link } from "react-router-dom"
import toast from "react-hot-toast"
import { FaEye, FaEyeSlash } from "react-icons/fa"
const cookies = new Cookies()

function Signup({ setIsAuth }) {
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
            const userRef = await createUserWithEmailAndPassword(auth, email, password)

            cookies.set("auth-token", userRef.user.refreshToken)
            setEmail("")
            setPassword("")
            setIsAuth(cookies.get("auth-token"))
            toast.success("Signed Up Successfully")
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
            toast.success("Signed In Successfully")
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
            <p className="text-center m-5 text-2xl font-bold">Sign Up</p>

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
                    ? <FaEyeSlash className="m-2" onClick={toggleHidden}/>
                    : <FaEye className="m-2" onClick={toggleHidden}/>
                }
            </div>


            {error && <p className="text-red-500 text-xs text-center">{error}</p>}

            <p className="text-sm m-2 text-center mb-3">Already have an account? <Link to="/login" className="text-blue-400 underline">Login</Link></p>


            <button disabled={isLoadingEmailSignin} type="submit" className="loginBtn">
                {
                    isLoadingEmailSignin
                        ? "Creating Account..."
                        : "Create Account"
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
                        ? <span className="googleLoginBtn"><AiOutlineLoading className="animate-spin" /> Signing You Up...</span>
                        : <span className="googleLoginBtn">Sign up with Google < FcGoogle /></span>
                }
            </button>
        </form>
    )
}

export default Signup
