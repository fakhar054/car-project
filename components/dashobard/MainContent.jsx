"use client";
import React, { useState } from "react";
import { GrLanguage } from "react-icons/gr";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Globe } from "lucide-react";
import Dashboardtopbar from "../dashboardtopbar/Dashboardtopbar";

export default function MainContent() {
  // const [langouage, setLanguage] = useState("English");

  return (
    // <div className="container">
    //   <div className="bg-gray-900 text-white h-screen w-full">
    //     <div className="header-section flex items-center justify-between px-5 py-2  border-b-white">
    //       <div className="dashoboard">
    //         <h2 className="text-2xl font-extrabold">Dashboard</h2>
    //       </div>
    //       <div className="right-side">
    //         <div className="dropdown_div cursor-pointer">
    //           <DropdownMenu>
    //             <DropdownMenuTrigger asChild>
    //               <div className="flex items-center gap-2">
    //                 <Globe />
    //                 <p>{langouage}</p>
    //                 <ChevronDown />
    //               </div>
    //             </DropdownMenuTrigger>
    //             <DropdownMenuContent className="w-40" align="start">
    //               <DropdownMenuGroup>
    //                 <DropdownMenuItem onClick={() => setLanguage("English")}>
    //                   English
    //                   <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
    //                 </DropdownMenuItem>
    //                 <DropdownMenuItem
    //                   onClick={() => {
    //                     setLanguage("Arabic");
    //                   }}
    //                 >
    //                   Arabic
    //                   <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
    //                 </DropdownMenuItem>
    //               </DropdownMenuGroup>
    //             </DropdownMenuContent>
    //           </DropdownMenu>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <Dashboardtopbar />
  );
}
