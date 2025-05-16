import React from 'react'
import { Menubar } from 'primereact/menubar';

function MenuBar() {


  return (
    <div>
       <Menubar
        start={'Welcome to Ecommerce'}
        pt={{
          root: { className: 'bg-blue-500 text-white p-4 shadow-md' },
          start: { className: 'font-bold text-xl text-white' },
        }}
      />
    </div>
  )
}

export default MenuBar
