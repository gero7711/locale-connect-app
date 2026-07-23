import Login from "../components/Login";
import "./LoginPage.css";

function LoginPage() {
  return (
    <div className="login-page">
      <h1>LocaleConnect</h1>
      <p>Connecting people based on their needs.</p>

      <Login />
    </div>
  );
}

export default LoginPage;