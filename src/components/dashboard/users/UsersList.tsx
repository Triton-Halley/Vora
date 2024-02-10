import React from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import { Button, FormLabel, Input, Option, Select } from '@mui/joy';
import { TableFooter } from '@mui/material';

export default function UsersList() {
    return (
        <div className='mt-10 flex flex-col gap-5'>
            <div className='flex items-center gap-5 w-full'>
                <div className='w-full'>
                    <Input startDecorator={<SearchRoundedIcon fontSize='small' />} size='sm' placeholder='نام کاربری ، ایمیل ' />
                </div>
                <div className='w-full'>
                    <Select startDecorator={<LockRoundedIcon fontSize='small' />} size='sm' defaultValue="none" placeholder={"سطح دسترسی"}>
                        <Option value={"none"} >انتخاب</Option>
                        <Option value={"admin"}>ادمین</Option>
                    </Select>
                </div>
                <div>
                    <Button size='sm'>جستجو</Button>
                </div>
            </div>

            <TableContainer >
                <Table size='small'>
                    <TableHead>
                        <TableRow>
                            <TableCell>شناسه</TableCell>
                            <TableCell>نام کاربری</TableCell>
                            <TableCell>سطح دسترسی</TableCell>
                            <TableCell>شماره تلفن</TableCell>
                            <TableCell>ایمیل</TableCell>
                            <TableCell>وضعیت</TableCell>
                            <TableCell>ویرایش</TableCell>
                            <TableCell>حذف</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody></TableBody>
                    <TableFooter>
                        
                    </TableFooter>
                </Table>

            </TableContainer>
        </div>
    )
}
