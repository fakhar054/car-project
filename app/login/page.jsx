import React from "react";
import LoginForm from "@/components/login/LoginForm";
import LoginSlider from "@/components/login/LoginSlider";

export default function page() {
  return (
    <div className="parent_div min-h-screen w-full bg-gray-200 flex items-center">
      <div className="container bg-white flex h-[500px]   justify-center mx-auto my-auto rounded-2xl">
        <div className="w-full mx-10 lg:w-1/2 ">
          <LoginForm />
        </div>
        <div className="hidden w-1/2 lg:block">
          <LoginSlider />
        </div>
      </div>
    </div>
  );
}
