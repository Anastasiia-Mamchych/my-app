import React, { useState } from "react";
import { Meta, StoryObj } from "@storybook/react";
import { SidebarMenu } from "./SidebarMenu";
import "./sidebar.css";

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof SidebarMenu>;

const sampleItems = [
  { id: "1", title: "Home" },
  { id: "2", title: "About" },
  {
    id: "3",
    title: "Services",
    children: [
      { id: "3-1", title: "Web Development" },
      { id: "3-2", title: "Design" },
      {
        id: "3-3",
        title: "Marketing",
        children: [
          { id: "3-3-1", title: "SEO" },
          { id: "3-3-2", title: "Social Media" },
        ],
      },
    ],
  },
  { id: "4", title: "Contact" },
];

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [showBtn, setShowBtn] = useState(true);

    const handleOpen = () => {
      setOpen(true);
      setShowBtn(false);
    };

    return (
      <div className="story-container">
        <button
          onClick={handleOpen}
          className={`open-btn ${!showBtn ? "hidden" : ""}`}
        >
          <span>➔</span>
        </button>

        <SidebarMenu
          open={open}
          onClose={() => {
            setOpen(false);
            setTimeout(() => setShowBtn(true), 400); // показати кнопку після закриття меню
          }}
          items={sampleItems}
        />
      </div>
    );
  },
};