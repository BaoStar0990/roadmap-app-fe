import { yupResolver } from "@hookform/resolvers/yup";
import DOMPurify from "dompurify";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import Button from "../../../components/Button/Button";
import StandardInput from "../../../components/StandardInput/StandardInput";
import { userService } from "../services/user.service";
import { toast } from "react-toastify";

type ForgotPasswordFormInputs = {
  email: string;
};
export function ForgotPasswordModal({
  setOpen,
}: {
  setOpen: (open: boolean) => void;
}) {
  const scheme = yup.object({
    email: yup
      .string()
      .email("Please enter a valid email")
      .required("Please enter email")
      .transform((value) => DOMPurify.sanitize(value)),
  });

  const { control, handleSubmit } = useForm<ForgotPasswordFormInputs>({
    defaultValues: {
      email: "",
    },
    resolver: yupResolver(scheme),
  });
  const handleChangePassword = (data: ForgotPasswordFormInputs) => {
    console.log("Forgot password data", data);
    userService
      .forgotPassword(data.email)
      .then((response) => {
        console.log("forgot password", response);
        if (response.code === 2000) {
          toast.success("Password reset link has been sent to your email.");
          setOpen(false);
        }
      })
      .catch((error) => {
        console.log("Forgot password error", error);
        toast.error(
          `${error?.response?.data?.message || "Failed to send reset link."}`
        );
      });
  };
  return (
    <div className="bg-white rounded-lg p-5 flex flex-col justify-between w-[552px] h-full gap-2 shrink">
      <div className="flex flex-row justify-between items-center">
        <div>
          <p className="text-2xl">Reset Password</p>
          <p className="text-[#979797] text-xs">
            Enter your registered email address to receive a password reset
            link. Follow the instructions in the email to create a new password.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center">
        <StandardInput id="email" label="Email" control={control} required />
      </div>
      <div className="flex flex-row justify-between items-start">
        <Button
          text="Cancel"
          border={true}
          textColor="#585858ff"
          rounded={8}
          onClick={() => setOpen(false)}
        />
        <Button
          text="Save"
          textColor="#FFFFFF"
          backgroundColor="#05ba02ff"
          paddingTop={5}
          paddingBottom={5}
          rounded={8}
          onClick={handleSubmit(handleChangePassword)}
        />
      </div>
    </div>
  );
}
