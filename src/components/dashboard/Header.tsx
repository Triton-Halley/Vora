import React from 'react';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import { IconButton } from '@mui/material';
const Header = () => {
    return (
        <div className='bg-[#15161b] w-full  text-white flex justify-between p-2'>
            <div></div>
            <div className='flex'>
                <IconButton>
                    <AccountCircleRoundedIcon sx={{ color: "white" }} />
                </IconButton>
                <div>
                    <p className='text-sm'>admin</p>
                    <p className='text-sm text-gray-400'>ادمین</p>
                </div>
            </div>
        </div>
    );
};

export default Header;