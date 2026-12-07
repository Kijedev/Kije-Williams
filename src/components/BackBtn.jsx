import React from "react";
import { useNavigate } from "react-router";
import { IoChevronBackOutline } from "react-icons/io5";

export default function BackBtn() {
  const navigate = useNavigate();

  return (
    <div>
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-neutral-500 hover:text-white ml-6 lg:ml-0"
      >
        <IoChevronBackOutline /> All Projects
      </button>
    </div>
  );
}
