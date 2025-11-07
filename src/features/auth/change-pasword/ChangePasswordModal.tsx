import { yupResolver } from "@hookform/resolvers/yup";
import DOMPurify from "dompurify";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
import Button from "../../../components/Button/Button";
import StandardInput from "../../../components/StandardInput/StandardInput";
import { StorageKeys } from "../../../constants/storage-key";
import { authenticateService } from "../services/authenticate.service";
import { userService } from "../services/user.service";

type ChangePasswordFormInputs = {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};
export function ChangePasswordModal({
  setOpen,
}: {
  setOpen: (open: boolean) => void;
}) {
  const navigate = useNavigate();

  const scheme = yup.object({
    oldPassword: yup.string().required("Please enter old password"),
    newPassword: yup
      .string()
      .min(8, "Password must be at least 8 characters")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#!%*?&])[A-Za-z\d@$#!%*?&]/,
        "Must include upper, lower, number & special"
      )
      .required("Please enter password")
      .transform((value) => DOMPurify.sanitize(value)),
    confirmNewPassword: yup
      .string()
      .required()
      .oneOf([yup.ref("newPassword"), ""], "Password must match"),
  });

  const { control, handleSubmit } = useForm<ChangePasswordFormInputs>({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    resolver: yupResolver(scheme),
  });
  const handleChangePassword = (data: ChangePasswordFormInputs) => {
    const requestData = {
      oldPassword: data.oldPassword,
      newPassword: data.newPassword,
    };
    userService
      .changePassword(requestData)
      .then((response) => {
        console.log("change password", response);
        if (response.code === 2000) {
          toast.success("Password changed successfully!");
          setOpen(false);

          authenticateService.logout().then(() => {
            // Xoá token khỏi localStorage
            localStorage.removeItem(StorageKeys.PROFILE);
            // Chuyển hướng về trang home
            navigate("/auth");
          });
        } else {
          toast.error(`Failed to change password. ${response.message}`);
        }
      })
      .catch((err) => {
        console.log("change password err", err);
        toast.error(
          `${err.response?.data?.message || "Failed to change password."}`
        );
      });
  };
  return (
    <div className="bg-white rounded-lg p-5 flex flex-col justify-between w-[552px] h-full gap-2 shrink">
      <div className="flex flex-row justify-between items-center">
        <div>
          <p className="text-2xl">Change Password</p>
          <p className="text-[#979797] text-xs">
            To change your password, enter your current password, then create a
            new password and confirm it. New passwords must be at least 8
            characters and contain a mix of letters and numbers. After changing,
            you may need to sign in again on some devices.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center">
        <StandardInput
          id="oldPassword"
          type="password"
          label="Old Password"
          control={control}
          required
        />
        <StandardInput
          id="newPassword"
          type="password"
          label="New Password"
          control={control}
          required
        />
        <StandardInput
          id="confirmNewPassword"
          type="password"
          label="Confirm Password"
          control={control}
          required
        />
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
