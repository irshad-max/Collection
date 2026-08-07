import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
const Register_page = () => {
  return (
    <>
      <div className="Registr_containers">
        <div className="Logo"><img src="/photo/logo.png" alt="logo" /></div>
        <div className="welcome_greeting">
          <p>Join Baatchit</p>
        </div>
        <p className="text">Create your <span>Baatchit account</span></p>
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
          <button className="submit">Create your Baatchit account</button>
          <br />
        </form>
        <p className="text3">
          Already on Baatchit?<Link to="/">Sign in</Link>
        </p>
      </div>
    </>
  );
};
export default Register_page;
