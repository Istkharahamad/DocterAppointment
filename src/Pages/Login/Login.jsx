import { useState } from "react";

const Login = () => {
  const [state, setState] = useState("Sign Up");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmitHandler = (event) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w[340] sm:min-w-96 border border-xl text-zinc-60 text-sm shadow-lg ">
        <p className="text-2xl font-semibold">
          {state == "Sign Up" ? "Create Account" : "Login"}
        </p>
        <p>
          Please {state == "Sign Up" ? "sign up" : "Login in "} to book
          appointment
        </p>
        {state === "Sign Up" && (
          <div className="w-full">
            <p>Full Name</p>
            <input
              className="border border-zinc-300 rounded w-full p-2 pt-1"
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 pt-1"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>
        <div className="w-full">
          <p>password</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 pt-1"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>
        <button className="bg-[#5f6FFF] text-white w-full py-2 rounded-md text-base">
          {" "}
          <p>{state == "Sign Up" ? "Create Account" : "Login"}</p>
        </button>
        {state === "Sign Up" ? (
          <p>
            Alrady have an Acount ?{" "}
            <span
              onClick={() => setState("Login")}
              className="text-[#5f6FFF] underline cursor-pointer">
              Login hear
            </span>{" "}
          </p>
        ) : (
          <p>
            Create an new account ?{" "}
            <span
              onClick={() => setState("Sign Up")}
              className="text-[#5f6FFF] underline cursor-pointer">
              click hear
            </span>{" "}
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
