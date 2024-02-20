import React from "react";
import Avatar from "../components/home/hospital-initiator-employee/Avatar";
import { StoryObj } from "@storybook/react";
type Story = StoryObj<typeof meta>;
const meta = {
    title: "Form/Image/User/Avatar",
    component: Avatar,
    parameters: {
        // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
        layout: 'centered',
    },
    // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
    // tags: ['autodocs'],

}

export default meta;



export const AvatarImage: Story = {
    args: {
        img: "https://icon-library.com/images/avatar-icon-images/avatar-icon-images-4.jpg",
        name: "Avatar"
    }
}
