import React, { useRef, useState } from 'react'
// import ReactQuill from 'react-quill';
// import '../../../../../node_modules/react-quill/dist/quill.snow.css';
// import '../../../../../node_modules/react-quill/dist/quill.core.css';
// import 'react-quill/dist/quill.snow.css';
// import 'react-quill/dist/quill.core.css';
import { Editor as TinyEditor } from '@tinymce/tinymce-react';

type TEditor = {
  editorData: string;
  onChange: (editor: string) => void
}

export default function Editor({ editorData, onChange }: TEditor) {
  const [value, setValue] = useState('');
  const editorRef = useRef(null);

  return (
    <div>
      {/* <ReactQuill theme="snow" value={value} onChange={setValue} /> */}
      <TinyEditor
        tinymceScriptSrc={`http://localhost:3000/tinymce/tinymce.min.js`}
        // @ts-ignore
        onInit={(evt, editor) => editorRef.current = editor}
        init={{
          height: "90vh",
          menubar: true,
          plugins: [
            'advlist', 'autolink', 'lists', 'link', 'image', 'charmap',
            'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
            'insertdatetime', 'media', 'table', 'preview', 'help', 'wordcount', 'quickbars'
          ],
          font_family_formats: "Vazirmatn; Andale Mono=andale mono,times; Arial=arial,helvetica,sans-serif; Arial Black=arial black,avant garde; Book Antiqua=book antiqua,palatino; Comic Sans MS=comic sans ms,sans-serif; Courier New=courier new,courier; Georgia=georgia,palatino; Helvetica=helvetica; Impact=impact,chicago; Oswald=oswald; Symbol=symbol; Tahoma=tahoma,arial,helvetica,sans-serif; Terminal=terminal,monaco; Times New Roman=times new roman,times; Trebuchet MS=trebuchet ms,geneva; Verdana=verdana,geneva; Webdings=webdings; Wingdings=wingdings,zapf dingbats",
          contextmenu: "undo redo | image | inserttable | cell row column deletetable ",
          toolbar: 'undo redo | blocks | ' + ' fontfamily fontsizeinput |' +
            'bold italic forecolor | alignleft aligncenter ' +
            'alignright alignjustify | bullist numlist outdent indent | ' +
            'removeformat image preview media quickimage | help',
          content_style: "@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&family=Vazirmatn:wght@100..900&display=swap') body { font - family:Vazirmatn; font-size:14px }"
        }}
        value={editorData}
        // onChange={(_, e) => {
        //   // onChange(e)
        //   console.log(e)
        // }}
        onEditorChange={(a, e) => {
          onChange(a);
        }}
      />
    </div>
  )
}
