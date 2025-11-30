import { yupResolver } from "@hookform/resolvers/yup";
import DOMPurify from "dompurify";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaUser } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Bounce, toast, ToastContainer } from "react-toastify";
import * as yup from "yup";
import FloatingInput from "../../../components/FloatingInput/FloatingInput";
import FloatingSelect from "../../../components/FloatingSelect/FloatingSelect";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import {
  getprofile,
  login,
  register,
} from "../../../store/slices/auth/userSlice";
import { ForgotPasswordModal } from "../forgot-password/ForgotPasswordModal";

type LoginFormInputs = {
  username: string;
  password: string;
};
type RegisterFormInputs = {
  firstName: string;
  lastName: string;
  email: string;
  role: "STUDENT" | "TEACHER";
  gender: "MALE" | "FEMALE" | "OTHER";
  username: string;
  password: string;
  confirmPassword: string;
};

function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const section = searchParams.get("section");
  const [isLoginMode, setIsLoginMode] = useState(
    section === "sign-in" || section === null
  );
  const [openForgotPassword, setOpenForgotPassword] = useState(false);

  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth.user);

  const handleOnSubmitLogin = async (data: LoginFormInputs) => {
    try {
      const resultAction = await dispatch(
        login({ username: data.username, password: data.password })
      );
      if (login.fulfilled.match(resultAction)) {
        await dispatch(getprofile());
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleOnSubmitRegister = async (data: RegisterFormInputs) => {
    try {
      const resultAction = await dispatch(
        register({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          role: data.role,
          gender: data.gender,
          username: data.username,
          password: data.password,
        })
      );
      if (register.fulfilled.match(resultAction)) {
        toast.success(
          "You've registered successfully! Please log in to continue.",
          { onClose: () => handleSignInClick() }
        );
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleSignUpClick = () => {
    setIsLoginMode(false);
    navigate("/auth/?section=sign-up");
  };
  const handleSignInClick = () => {
    setIsLoginMode(true);
    navigate("/auth/?section=sign-in");
  };

  const schemaLogin = yup.object({
    username: yup
      .string()
      .required("Please enter your username")
      .transform((value) => DOMPurify.sanitize(value)),
    password: yup
      .string()
      .required("Please enter your password")
      .transform((value) => DOMPurify.sanitize(value)),
  });

  const schemaRegister = yup.object({
    firstName: yup
      .string()
      .required("Please enter first name")
      .transform((value) => DOMPurify.sanitize(value)),
    lastName: yup
      .string()
      .required("Please enter last name")
      .transform((value) => DOMPurify.sanitize(value)),
    email: yup
      .string()
      .email("Please enter a valid email")
      .required("Please enter email")
      .transform((value) => DOMPurify.sanitize(value)),
    role: yup
      .string<"STUDENT" | "TEACHER">()
      .required()
      .oneOf(["STUDENT", "TEACHER"]),
    gender: yup
      .string<"MALE" | "FEMALE" | "OTHER">()
      .required()
      .oneOf(["MALE", "FEMALE", "OTHER"]),
    username: yup
      .string()
      .required("Please enter username")
      .transform((value) => DOMPurify.sanitize(value)),
    password: yup
      .string()
      .min(8, "Password must be at least 8 characters")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#!%*?&])[A-Za-z\d@$#!%*?&]/,
        "Must include upper, lower, number & special"
      )
      .required("Please enter password")
      .transform((value) => DOMPurify.sanitize(value)),
    confirmPassword: yup
      .string()
      .required()
      .oneOf([yup.ref("password"), ""], "Password must match"),
  });

  const loginFormControl = useForm<LoginFormInputs>({
    defaultValues: {
      username: "",
      password: "",
    },
    resolver: yupResolver(schemaLogin),
  });

  const registerFormControl = useForm<RegisterFormInputs>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      role: "STUDENT",
      gender: "MALE",
      username: "",
      password: "",
      confirmPassword: "",
    },
    resolver: yupResolver(schemaRegister),
  });
  return (
    <div className="h-screen">
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <div
        className="bg-[#0F1415] border-[#157EFF] border-solid mx-auto my-20
                border-[1.5px] shadow-[0_0_30px_#1557ffff] overflow-hidden
                w-[850px] h-[500px] relative flex flex-row justify-center items-center"
      >
        <motion.div
          className={`bg-gradient-to-br from-[#00157EFF] to-[#010e23ff] w-[1250px] h-[1000px]
            absolute duration-1800 z-0
             border-[#157EFF] border-solid border-b-[1.5px] transition-all ${
               isLoginMode
                 ? " origin-bottom-right -top-1/2 -right-1"
                 : " origin-bottom-left -top-1/6 -right-1/2"
             }`}
          style={{
            transform: isLoginMode
              ? "rotate(5deg) skewY(50deg)"
              : "rotate(-5deg) skewY(-62deg)",
          }}
        ></motion.div>

        {/* AnimatePresence quản lý form */}
        <AnimatePresence mode="wait">
          {isLoginMode ? (
            <motion.div
              key="login"
              className="flex flex-row justify-between items-center text-white gap-35"
            >
              {/* login form */}
              <form
                className="flex-1 px-6"
                onSubmit={loginFormControl.handleSubmit(handleOnSubmitLogin)}
              >
                <motion.div
                  className="flex flex-col justify-center items-center gap-1"
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                  <p className="text-white/90 font-bold text-3xl mb-6">Login</p>
                  <FloatingInput
                    id="username"
                    label="Username"
                    icon={<FaUser />}
                    control={loginFormControl.control}
                  />
                  <FloatingInput
                    id="password"
                    type="password"
                    label="Password"
                    control={loginFormControl.control}
                  />

                  <button
                    className={`w-full bg-gradient-to-r from-cyan-500 to-blue-600 
        border-solid border-cyan-400/30 border-[1.5px] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]
        cursor-pointer hover:from-cyan-400 hover:to-blue-500 transition-all
        duration-300 text-white py-3 rounded-xl font-semibold mt-2 ${
          loading ? "opacity-70 cursor-not-allowed" : ""
        }`}
                    type="submit"
                  >
                    {loading ? "Logging in..." : "Login"}
                  </button>
                  <p className="text-sm mt-4 text-gray-400">
                    Don't have an account?{" "}
                    <span
                      className="text-cyan-400 cursor-pointer hover:text-cyan-300 transition-colors font-medium"
                      onClick={handleSignUpClick}
                    >
                      Sign up
                    </span>
                  </p>
                  <p
                    className="text-sm text-cyan-400 cursor-pointer hover:text-cyan-300 transition-colors"
                    onClick={() => setOpenForgotPassword(!openForgotPassword)}
                  >
                    Forgot password?
                  </p>
                </motion.div>
              </form>

              {/* sign-in right */}
              <motion.div
                className="flex flex-col justify-center items-end text-end flex-1"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <div className="flex flex-col items-end -translate-y-1/4">
                  <p className="text-white text-4xl font-bold mb-4 text-wrap">
                    WELCOME BACK!
                  </p>
                  <p className="text-white/90 text-sm max-w-[220px]">
                    Sign in to continue your journey.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="signup"
              className="flex flex-row px-[40px] text-white mx-4 gap-30 my-5 z-100 "
            >
              {/* sign-up left */}
              <motion.div
                className="flex flex-col justify-center items-start text-start flex-1/3 "
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <div className="flex flex-col items-start text-wrap -translate-y-1/4">
                  <p className="text-white text-4xl font-bold mb-4">
                    JOIN US TODAY!
                  </p>
                  <p className="text-white/90 text-sm max-w-[220px]">
                    Sign up now and unlock new experiences.
                  </p>
                </div>
              </motion.div>

              {/* sign-up form */}
              <motion.form
                className="flex flex-col justify-center items-center gap-0 px-2"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 100 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                onSubmit={registerFormControl.handleSubmit(
                  handleOnSubmitRegister
                )}
              >
                <p className="text-white/90 font-bold text-3xl mb-4">Sign Up</p>
                <div className="flex flex-row gap-3 w-full">
                  <FloatingInput
                    id="firstName"
                    label="First name"
                    control={registerFormControl.control}
                  />
                  <FloatingInput
                    id="lastName"
                    label="Last name"
                    control={registerFormControl.control}
                  />
                </div>
                <div className="flex flex-row gap-3 w-full">
                  <FloatingInput
                    id="email"
                    label="Email"
                    type="email"
                    icon={<MdEmail />}
                    control={registerFormControl.control}
                  />
                  <div className="flex-1/2">
                    <FloatingSelect
                      id="gender"
                      theme="dark"
                      label="Gender"
                      control={registerFormControl.control}
                      options={[
                        { value: "MALE", label: "Male" },
                        { value: "FEMALE", label: "Female" },
                        { value: "OTHER", label: "Other" },
                      ]}
                    />
                  </div>
                </div>
                <div className="flex flex-row gap-3 w-full">
                  <FloatingInput
                    id="username"
                    label="Username"
                    icon={<FaUser />}
                    control={registerFormControl.control}
                  />
                  <div className="flex-1/2">
                    <FloatingSelect
                      id="role"
                      theme="dark"
                      label="Account type"
                      control={registerFormControl.control}
                      options={[
                        { value: "STUDENT", label: "Student" },
                        { value: "TEACHER", label: "Teacher" },
                      ]}
                    />
                  </div>
                </div>
                <div className="flex flex-row gap-3 w-full">
                  <FloatingInput
                    id="password"
                    type="password"
                    label="Password"
                    control={registerFormControl.control}
                  />
                  <FloatingInput
                    id="confirmPassword"
                    type="password"
                    label="Confirm Password"
                    control={registerFormControl.control}
                  />
                </div>
                <button
                  className={`w-full bg-gradient-to-r from-cyan-500 to-blue-600 
              border-solid border-cyan-400/30 border-[1.5px] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]
              cursor-pointer hover:from-cyan-400 hover:to-blue-500 transition-all
              duration-300 text-white py-3 rounded-xl font-semibold mt-1 mb-3 ${
                loading ? "opacity-70 cursor-not-allowed" : ""
              }`}
                  type="submit"
                >
                  {"Sign Up"}
                </button>
                <p className="text-sm z-100 text-gray-400">
                  Already have an account?{" "}
                  <span
                    className="text-cyan-400 cursor-pointer hover:text-cyan-300 transition-colors font-medium"
                    onClick={handleSignInClick}
                  >
                    Sign in
                  </span>
                </p>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* forgot password modal */}
      {openForgotPassword && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-200">
          <ForgotPasswordModal setOpen={setOpenForgotPassword} />
        </div>
      )}
    </div>
  );
}

export default Login;
