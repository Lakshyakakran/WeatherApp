import React from 'react'

const Header = () => {
    const today = new Date();
    const formattedDay = today.toLocaleDateString('en-US', { weekday: 'long' });
    const formattedDate = today.getDate();
    const formattedMonth = today.toLocaleDateString('en-US', { month: 'long' });
    const formatttedYear = today.getFullYear();
  return (
    <>
     <header className='w-full h-24  p-4 flex justify-between items-center'>
        {/* Date & time */}
        <div className='flex flex-col  h-full text-white'> 
            <h1 className='text-4xl font-bold mt-1'>{formattedDay}</h1>
            <h2 className='text-[1.1rem] font-bold'>{formattedDate}{formattedMonth }</h2>
        </div>
            <h1 className='text-[1rem] font-bold mt-9'>{formatttedYear}</h1>
        
                 </header>
    </>
  )
}

export default Header
