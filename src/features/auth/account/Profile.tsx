import { yupResolver } from "@hookform/resolvers/yup";
import DOMPurify from "dompurify";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Bounce, toast, ToastContainer } from "react-toastify";
import * as yup from "yup";
import Button from "../../../components/Button/Button";
import FloatingSelect from "../../../components/FloatingSelect/FloatingSelect";
import StandardInput from "../../../components/StandardInput/StandardInput";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { setAvatar, setUser } from "../../../store/slices/auth/userSlice";
import { ChangePasswordModal } from "../change-pasword/ChangePasswordModal";
import { userService } from "../services/user.service";

type ProfileFormInputs = {
  firstName: string;
  lastName: string;
  email: string;
  gender: "MALE" | "FEMALE" | "OTHER";
};

function Profile() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.auth.user.profile);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [openChangePassword, setOpenChangePassword] = useState(false);

  const schema = yup.object({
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
      .oneOf([profile?.email ?? ""]),
    gender: yup
      .string<"MALE" | "FEMALE" | "OTHER">()
      .required()
      .oneOf(["MALE", "FEMALE", "OTHER"]),
  });

  const { control, handleSubmit } = useForm<ProfileFormInputs>({
    defaultValues: {
      firstName: profile?.firstName,
      lastName: profile?.lastName,
      email: profile?.email,
      gender: profile?.gender,
    },
    resolver: yupResolver(schema),
  });

  const handleSaveProfile = async (data: ProfileFormInputs) => {
    try {
      console.log(data);
      const response = await userService.updateProfile(data);
      if (response.result) {
        dispatch(setUser(response.result));
        toast.success("Updated profile successfully!");
      } else {
        toast.error(`Failed to update profile. ${response.message}`);
      }
    } catch (err) {
      console.log(err);
      toast.error(`Failed to update profile.`);
    }
  };

  const handleEditAvatar = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e.target.files?.[0];
      if (!file) return;
      // call api upload avatar

      const response = await userService.updateAvatar(file);
      if (response.code === 2000 && response.result)
        // set url avatar
        dispatch(setAvatar(response.result));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to update avatar");
    }
  };
  return (
    <div className="">
      <ToastContainer
        position="top-right"
        autoClose={3000}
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

      <div className="text-3xl font-bold ">Profile</div>
      <div className="my-4 relative lg:w-[120px] md:w-[100px] w-[60px] ">
        <div className="w-32 h-32 rounded-full overflow-hidden">
          <img
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
            src={profile?.avatar ?? "/images/avatar.jpg"}
            alt="logo-icon"
          />
        </div>
        <div className="absolute right-0 bottom-0">
          <button
            onClick={handleEditAvatar}
            className="cursor-pointer border-3 border-white bg-gray-700 text-white rounded-md md:px-3 px-1 md:py-0.5 px-0 text-sm "
          >
            Edit
          </button>
        </div>
      </div>
      <form
        id="profileForm"
        method="POST"
        onSubmit={handleSubmit(handleSaveProfile)}
      >
        <StandardInput
          id="firstName"
          label="First Name"
          control={control}
          required
        />
        <StandardInput
          id="lastName"
          label="Last Name"
          control={control}
          required
        />
        <StandardInput
          id="email"
          type="email"
          label="Email"
          control={control}
          required
          disable
        />
        <div className="flex flex-row gap-4 justify-between items-start">
          <div className="flex-1/2">
            <FloatingSelect
              id="gender"
              label="Gender"
              control={control}
              options={[
                { value: "MALE", label: "Male" },
                { value: "FEMALE", label: "Female" },
                { value: "OTHER", label: "Other" },
              ]}
            />
          </div>

          <div
            className="w-full flex-1/2 pr-8 bg-transparent border-b-2 
              border-black relative text-black outline-none py-2 text-base"
          >
            <label htmlFor="role" className="absolute text-sm -top-3">
              Account Type
            </label>
            <div id="role" className="">
              {profile?.role === "STUDENT" ? "Student" : "Teacher"}
            </div>
          </div>
        </div>
      </form>
      <div className="flex flex-row justify-end gap-2 ">
        {/* btn change password */}
        <Button
          text="Change Password"
          backgroundColor="#FFFFFF"
          textColor="#000000"
          border
          borderColor="#000000"
          hoverColor="#b5b5b51b"
          paddingBottom={8}
          paddingTop={8}
          onClick={() => setOpenChangePassword(!openChangePassword)}
        />
        {/* btn save profile */}
        <Button
          onClick={handleSubmit(handleSaveProfile)}
          text="Save Profile"
          backgroundColor="#000000"
          textColor="#FFFFFF"
          paddingBottom={8}
          paddingTop={8}
        />
      </div>
      <div className="fixed z-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        {openChangePassword && (
          <div>
            <ChangePasswordModal setOpen={setOpenChangePassword} />
          </div>
        )}
      </div>
      {openChangePassword && (
        <div
          onClick={() => setOpenChangePassword(false)}
          className="fixed top-0 left-0 h-full w-full bg-black opacity-49 z-[119]"
        ></div>
      )}

      {/* Input file ẩn */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="absolute w-0 h-0 opacity-0"
      />
    </div>
  );
}

export default Profile;
