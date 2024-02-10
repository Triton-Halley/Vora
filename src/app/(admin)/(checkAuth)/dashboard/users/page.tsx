"use client";
import React from 'react'
import Header from '@/components/dashboard/users/Header';
import UsersList from '@/components/dashboard/users/UsersList';

export default function page() {
  return (
    <div className='w-full p-5'>
      <Header />
      <UsersList />
    </div>
  )
}
