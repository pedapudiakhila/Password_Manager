import React from 'react'
const Navbar = () => {
  return (
    <nav className='bg-slate-800 text-white'>
      <div className="conatiner px-40 mx-auto flex justify-between items-center h-15 py-3">
        <div className="logo font-bold text-white text-2xl">
          <span className='text-purple-500'> &lt; </span>Pass
          <span className='text-purple-500'>OP/&gt; </span></div>
    {/* <ul>
        <li className='flex gap-5'>
            <a className='hover:font-bold' href="/">Home</a>
            <a className='hover:font-bold' href="#">About</a>
            <a className='hover:font-bold' href="#">Contact</a>
        </li>
    </ul> */}
    <button className='text-white bg-purple-500 my-5 rounded-lg flex gap-4'>
      <img className='invert-0 w-10 p-1 rounded-lg' src="/icons/github.png" alt="github_logo" />
    </button>
    </div>
    </nav>
  )
}

export default Navbar
