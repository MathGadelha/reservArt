import { BackgroundLogin } from "../components/backgroundLogin";
import { LoginForm } from "../components/form";
import { LoginLayout } from "../components/layout";

const Login = () => {
  return (
    <LoginLayout>
      <LoginForm />
      <BackgroundLogin />
    </LoginLayout>
  );
};

export { Login };
