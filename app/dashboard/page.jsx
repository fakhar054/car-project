import React from "react";
import Sidebar from "@/components/dashobard/Sidebar";
import MainContent from "@/components/dashobard/MainContent";

export default function page() {
  return (
    <div className="flex h-screen w-full bg-gray-200 ">
      <Sidebar />
      <MainContent />
    </div>
  );
}
