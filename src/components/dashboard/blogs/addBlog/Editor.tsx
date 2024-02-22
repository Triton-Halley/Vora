import React, { useState } from 'react'
import ReactQuill from 'react-quill';
import '../../../../../node_modules/react-quill/dist/quill.snow.css';
import '../../../../../node_modules/react-quill/dist/quill.core.css';
import 'react-quill/dist/quill.snow.css';
import 'react-quill/dist/quill.core.css';

export default function Editor() {
  const [value, setValue] = useState('');
  return (
    <div>
      <ReactQuill theme="snow" value={value} onChange={setValue} />
    </div>
  )
}
