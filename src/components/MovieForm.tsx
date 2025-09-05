import React, { useState } from 'react'
type Prop = {
    onAdd: (name: string) => void;
};
export default function MovieForm({ onAdd }: Prop) {
    const [name, setName] = useState("");
    const handleAdd = () => {
        if (name.trim()) {
            onAdd(name.trim());
            setName("");
        }
    };
  return (
      <div >
          <div className=' bg-white rounded-xl p-4 text-black'>
              <h3>Tên phim:</h3>
              <input type="text" placeholder='nhập tên phim chuẩn bị chiếu' value={name} onChange={e => setName(e.target.value)} className='w-[80%] h-10 rounded-lg text-black' />
              <button onClick={handleAdd} disabled={!name.trim()} className={'px-4 py-2 rounded-lg font-semibold ${name.trim() ? "bg-white text-purple-600 hover:bg-gray-200": "bg-gray-400 cursor-not-allowed"}'}>Thêm phim</button>
          </div>
    </div>
  )
}
