import React, { useEffect, useState } from 'react'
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
import { IconButton, TableFooter } from '@mui/material';
import UserApi from '@/services/api/dashboard/UsersApi';
import { IUser } from '@/models/IUsers';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';

export default function UsersList() {
    const [users, setUsers] = useState<IUser[] | undefined>(undefined)
    useEffect(() => {
        const user = (UserApi.getAllUser<IUser[]>().then(axios =>
            setUsers(axios.data)))
    }, [])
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
                        {users && users.map((user) => {
                            return <TableRow key={user.id}>
                                <TableCell align='center'>{user.id}</TableCell>
                                <TableCell align='center'>{user.username}</TableCell>
                                <TableCell align='center'>{user.role}</TableCell>
                                <TableCell align='center'>{user.phone || "-"}</TableCell>
                                <TableCell align='center'>{user.email}</TableCell>
                                <TableCell align='center'>{user.status === 1 ? "فعال" : "غیر فعال"}</TableCell>
                                <TableCell align='center'><IconButton><ModeEditOutlineOutlinedIcon color='info' fontSize='small' /></IconButton></TableCell>
                                <TableCell align='center'><IconButton><DeleteOutlinedIcon color='error' fontSize='small' /></IconButton></TableCell>
                            </TableRow>
                        })}
                    </TableBody>
                    <TableFooter>

                    </TableFooter>
                </Table>

            </TableContainer>
        </div>
    )
}
