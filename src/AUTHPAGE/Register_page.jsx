import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
const Register_page = () => {
  return (
    <>
      <div className="Registr_containers">
        <div className="Logo"></div>
        <div className="welcome_greeting">
          <p>Join Baatchit</p>
        </div>
        <p className="text">Create your Baatchit account</p>
        <p className="text1">Add a photo so friends know it's you</p>
        <form className="Form">
          <label htmlFor="photo" className="Profile_photo">
            <div></div>
          </label>
          <input type="file" id="photo" />
          <br />
          <label>Username</label>
          <br />
          <input type="text" placeholder="ENTER YOUR EMAIL" />
          <br />
          <label>Email</label>
          <br />
          <input type="text" placeholder="ENTER YOUR EMAIL" />
          <br />
          <label>Password</label>
          <br />
          <input type="text" placeholder="ENTER YOUR PASSWORD" />
          <br />
          <input type="submit" value="Create Account" />
          <br />
        </form>
        <p className="text2">
          Already on Baatchit?<Link to="/">Sign in</Link>
        </p>
      </div>
    </>
  );
};
export default Register_page;
