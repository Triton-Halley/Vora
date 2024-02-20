import { AvatarImage } from './Avatar.stories';
import React from "react";
import { Meta, StoryObj } from "@storybook/react";

type Story = StoryObj<typeof meta>;
const meta = {
    title: "Form/Image/User/Avatar",
    decorators: [(story => (<div className=''>{story()} </div>))]

} satisfies Meta<typeof AvatarImage>;

export default meta;



export const Comb: Story = {

}