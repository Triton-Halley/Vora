import { Button, Input, Option, Select } from '@mui/joy'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow'; import React from 'react'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { TableFooter } from '@mui/material';

export default function BlogList() {
    return (
        <div className='mt-10 flex flex-col gap-5'>
            <div className='flex items-center gap-5 w-full'>
                <div className='w-full'>
                    <Input startDecorator={<SearchRoundedIcon fontSize='small' />} size='sm' placeholder='نام کاربری ، ایمیل ' />
                </div>
                <div className='w-full'>
                    {/* <Select startDecorator={<LockRoundedIcon fontSize='small' />} size='sm' defaultValue="none" placeholder={"سطح دسترسی"}>
                <Option value={"none"} >انتخاب</Option>
                <Option value={"admin"}>ادمین</Option>
            </Select> */}
                </div>
                <div>
                    <Button size='sm'>جستجو</Button>
                </div>
            </div>

            <TableContainer >
                <Table size='small'>
                    <TableHead>
                        <TableRow>
                            <TableCell align='center'>شناسه</TableCell>
                            <TableCell align='center'>نام کاربری</TableCell>
                            <TableCell align='center'>سطح دسترسی</TableCell>
                            <TableCell align='center'>شماره تلفن</TableCell>
                            <TableCell align='center'>ایمیل</TableCell>
                            <TableCell align='center'>وضعیت</TableCell>
                            <TableCell align='center'>ویرایش</TableCell>
                            <TableCell align='center'>حذف</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>

                    </TableBody>
                    <TableFooter>

                    </TableFooter>
                </Table>

            </TableContainer>
        </div>
    )
}
