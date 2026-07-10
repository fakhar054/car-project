import React from "react";
import Image from "next/image";
import { IoHomeOutline } from "react-icons/io5";
import { MdKeyboardArrowDown } from "react-icons/md";
import { GiNestBirds } from "react-icons/gi";
import { MdSupportAgent } from "react-icons/md";
import { FaCarSide } from "react-icons/fa";
import { RiContactsFill } from "react-icons/ri";
import { IoBarChartSharp } from "react-icons/io5";
import { IoIosContacts } from "react-icons/io";
import { RiContactsLine } from "react-icons/ri";
import { IoMdLogOut } from "react-icons/io";

export default function Sidebar() {
  return (
    <div className="h-full bg-black flex flex-col ">
      <div className="w-64 lg:h-[90vh] overflow-y-hidden  md:block  text-white px-3 py-4 border-b border-b-white  ">
        <div className="logo_parent_div flex items-center gap-2 mb-5 ">
          <div className="imgdiv">
            <Image
              className="rounded-lg"
              src="/images/car.png"
              alt="logo Image"
              width={40}
              height={25}
            />
          </div>
          <div className="logo_content_div flex flex-col gap-0">
            <h6 className="font-bold">Demo</h6>
            <p className="text-sm">Admin Panel</p>
          </div>
        </div>

        <div className="custom-scrollbar lg:h-[90vh] h-[85vh] overflow-y-auto pb-7">
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoHomeOutline />
            <p className="sidebar_option">Dashboard</p>
          </div>
          <div className="flex items bg-center gap-1 px-3 my-2">
            <p className=" px-3">Managment</p>
          </div>

          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <GiNestBirds />
            <p className="sidebar_option">Partners</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <MdSupportAgent />
            <p className="sidebar_option">Agencies</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <FaCarSide />
            <p className="sidebar_option">Vehicals</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <RiContactsFill />
            <p className="sidebar_option">Drivers</p>
          </div>

          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoBarChartSharp />
            <p className="sidebar_option">Planning</p>
          </div>

          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoIosContacts />
            <p className="sidebar_option">Driver Summary</p>
          </div>

          <div className="flex items bg-center gap-1 px-3 my-2">
            <p className="text-sm px-3">Services</p>
          </div>

          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoIosContacts />
            <p className="sidebar_option">Packages</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoIosContacts />
            <p className="sidebar_option">Services Plan</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoIosContacts />
            <p className="sidebar_option">Bookings</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoIosContacts />
            <p className="sidebar_option">Kashaf</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoIosContacts />
            <p className="sidebar_option">Quotations</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoIosContacts />
            <p className="sidebar_option">Booking Calendar</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <IoIosContacts />
            <p className="sidebar_option">Inquiry</p>
          </div>

          <div className="flex items bg-center gap-1 px-3 my-2">
            <p className="text-sm px-3">Customers</p>
          </div>
          <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
            <RiContactsLine />
            <p className="sidebar_option">Customers</p>
          </div>

          <div>
            <div className="flex items bg-center gap-1 px-3 my-2">
              <p className="text-sm px-3">CRM</p>
            </div>
            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
              <RiContactsLine />
              <p className="sidebar_option">Leads</p>
            </div>
            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
              <RiContactsLine />
              <p className="sidebar_option">Opportunities</p>
            </div>
          </div>

          <div>
            <div className="flex items bg-center gap-1 px-3 my-2">
              <p className="text-sm px-3">Frequent Ask Questions</p>
            </div>
            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
              <RiContactsLine />
              <p className="sidebar_option">FAQ</p>
            </div>
          </div>

          <div>
            <div className="flex items bg-center gap-1 px-3 my-2">
              <p className="text-sm px-3">Communication</p>
            </div>
            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
              <RiContactsLine />
              <p className="sidebar_option">Agency Chat</p>
            </div>
          </div>

          <div>
            <div className="flex items bg-center gap-1 px-3 my-2">
              <p className="text-sm px-3">ADMINISTRATION</p>
            </div>
            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
              <RiContactsLine />
              <p className="sidebar_option">Users</p>
            </div>

            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
              <RiContactsLine />
              <p className="sidebar_option">Roles</p>
            </div>

            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
              <RiContactsLine />
              <p className="sidebar_option">Vehicle Type</p>
            </div>
            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
              <RiContactsLine />
              <p className="sidebar_option">Vehicle Make</p>
            </div>

            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm mb-8">
              <RiContactsLine />
              <p className="sidebar_option">Vehicle Model</p>
            </div>
            <div className="flex items-center gap-2 hover:cursor-pointer hover:bg-white  py-1.5 px-3 rounded-xl hover:text-black text-sm ">
              <RiContactsLine />
              <p className="sidebar_option">Vehicle Variant</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-red-600 px-3 text-lg flex flex-1 items-center ">
        <div className="flex items-center gap-2 hover:cursor-pointer   py-1.5 px-3 rounded-xl   ">
          <IoMdLogOut className="text-2xl" />
          <p className="sidebar_option ">Logout</p>
        </div>
      </div>
    </div>
  );
}
