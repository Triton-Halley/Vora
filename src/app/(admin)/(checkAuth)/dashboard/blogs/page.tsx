import BlogList from '@/components/dashboard/blogs/BlogList'
import Header from '@/components/dashboard/blogs/Header'
import React from 'react'

export default function page() {
  return (
    <div className='p-5'>
      <Header />
      <BlogList />
    </div>
  )
}
