import { useContext, useState } from "react";
import { AuthContext } from "@/context/Auth/authContext";
import AuthModal from "@/components/SignupLogin/Modals/AuthModal";
import AccountMenu from "@/components/SignupLogin/UI/AccountMenu";
import "@/scss/SignupLogin/AuthButtons.scss";

export default function AuthButtons(): JSX.Element {
  const { token, username, logout } = useContext(AuthContext);
  const [showAuth, setShowAuth] = useState<boolean>(false);

  return (
    <>
      {token ? (
        <AccountMenu username={username ?? ""} onLogout={logout} />
      ) : (
        <div className="authControls">
          <button
            onClick={() => setShowAuth(true)}
            aria-haspopup="dialog"
            aria-controls="auth-modal"
          >
            Sign in
          </button>
        </div>
      )}

      {showAuth && (
        <AuthModal onClose={() => setShowAuth(false)} initialMode="login" />
      )}
    </>
  );
}