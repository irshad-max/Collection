import { useForm } from "react-hook-form"
const Login_page = () => {
    const { register, handlesubmit } = useForm()
    return (
        <>
            <div className="containers">
                <div className="Logo"></div>
                <div className="welcome_greeting"><p>Welcome back</p></div>
                <p className="text">Sign in to Baatchit</p>
                <p className="text1">Pick up right where you left off with<br/>your circle</p>
                <form className="Form">
                    <label>Username</label><br />
                    <input type="text" placeholder="ENTER YOUR EMAIL" /><br />
                    <label>Password</label><br />
                    <input type="text" placeholder="ENTER YOUR PASSWORD" /><br />
                    <input type="submit" value="Login" /><br />
                </form>
                <p className="text2">New to Baatchit?Create Account</p>
            </div>
        </>
    )
}
export default Login_page;