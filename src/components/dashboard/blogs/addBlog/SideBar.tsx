import { TBlog } from '@/@types/app/blog/Blog'
import InputFileUpload from '@/components/util/InputFileUpload'
import { Button, Checkbox, Input, Textarea } from '@mui/joy'
import Link from 'next/link'
import React from 'react'

type TSideBar = {
  blogData: TBlog;
  onPublish: () => void;
  onDraft: () => void;
}


export default function SideBar({ blogData, onDraft, onPublish }: TSideBar) {


  function publishStatus() {
    switch (blogData.blogPublishStatus) {
      case 0:
        return "پیش نویس";
      case 0:
        return "منتشر شده";
      default:
        return "نامشخص"
    }
  }

  return (
    <div className='w-full'>
      <div className='flex flex-col justify-center w-full gap-5'>
        <div className='bg-white shadow-sm rounded-lg p-4'>
          <div>تنظیمات عنوان</div>
          <div>
            <Input placeholder='عنوان' value={blogData.title} />
          </div>
        </div>
        <div className='bg-white shadow-sm rounded-lg p-4'>
          <div className='flex items-center justify-between'>
            <strong>تنظیمات انتشار</strong>
            <Button variant='soft' size='sm' onClick={onDraft}>ذخیره پیش نویس</Button>
          </div>
          <div className='pt-2 flex flex-col gap-3'>
            <div className='flex items-center gap-3'>
              <strong>وضعیت انتشار :</strong>
              <p>{publishStatus()}</p>
            </div>
            <div>
              <Link href={"#"} className='text-sm text-blue-400 underline'>نمایش پست</Link>
            </div>
            <div>
              <Button variant='outlined' size='sm' onClick={onPublish}>انتشار</Button>
            </div>
          </div>
        </div>
        <div className='bg-white shadow-sm rounded-lg p-4'>
          <div>
            تنظیمات دسته ها
          </div>
          <div>
            <div>
              <ul className=''>
                <li>
                  <Checkbox label="دسته 1" defaultChecked />
                </li>
                <li>
                  <Checkbox label="دسته 2" />
                </li>
                <li>
                  <Checkbox label="دسته 3" />
                </li>
              </ul>
            </div>
            <div>
              <Link href={"/dashboard/category"} className='text-sm text-blue-400 underline'>افزودن دسته جدید +</Link>
            </div>
          </div>
        </div>
        <div className='bg-white shadow-sm rounded-lg p-4 flex flex-col gap-3'>
          <div>تنظمات هدر</div>
          <div>
            <p>تصویر بنر</p>
            <InputFileUpload title="آپلود تصویر" />
          </div>
          <div>
            <p>متن بنر</p>
            <Textarea minRows={4} />
          </div>
        </div>
        <div className='bg-white shadow-sm rounded-lg p-4'>
          <div>تنظیمات دیدگاه کاربران</div>
          <div>
            <Checkbox label="افزودن بخش دیدگاه" defaultChecked />
          </div>
        </div>
      </div>
    </div>
  )
}
