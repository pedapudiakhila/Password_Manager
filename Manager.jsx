import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { Bounce, ToastContainer, toast } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from "uuid"
import { fromJSON } from 'postcss';
const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])
    const getPasswords = async () => {
        const getPasswords = async () => {
            let req = await fetch("http://localhost:3000/")
            let passwords = await req.json()
            setpasswordArray(JSON.parse(passwords))
        }
        useEffect(() => {
            getPasswords();
        }, [])
    }
    useEffect(() => {
        getPasswords();
    }, [])
    const handleCopy = (text) => {
        toast("Copied to Clipboard!!",
            {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            }
        )
        navigator.clipboard.writeText(text)
    }
    const showPass = () => {
        passwordRef.current.type = "text"
        if (ref.current.src.includes("icons/close.png")) {
            ref.current.src = "icons/open.png"
            passwordRef.current.type = "password"
        }
        else {
            ref.current.src = "icons/close.png"
            passwordRef.current.type = "text"
        }
    }
    const savePass = async () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })
            setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            setform({ site: "", username: "", password: "" })
            toast("Password saved Successfully!!",
                {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Bounce,
                })
        }
        else {
            toast("Password not saved")
        }
    }
    const deletePass = async (id) => {
        let c = confirm("Do you really want to remove it?")
        if (c) {
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            let res = await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({id:form.id}) })
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
        }
        toast("Password deleted Successfully!!",
            {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Bounce,
            })
    }
    const editPass = (id) => {
        setform({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setpasswordArray(passwordArray.filter(item => item.id !== id))
    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
            <ToastContainer
                position='top-right'
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme='light'
                transition="Bounce"
            />
            <div className="absolute inset-0 -z-10 h-full w-full bg-purple-50 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
                <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div>
            </div>
            <div className="container md:py-10 md:mx-auto md:px-40 md:p-0 p-3 min-h-[80vh]">
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-purple-800'> &lt; </span>Pass
                    <span className='text-purple-800'>OP/&gt; </span></h1>
                <p className='text-purple-700 text-lg text-center'>This is your own Password Manager</p>
                <div className="text-black flex flex-col p-4 gap-8 items-center">
                    <input value={form.site} onChange={handleChange} placeholder='Enter Website URL' className='rounded-full border border-purple-500 w-full bg-white p-4 py-1' type="text" name='site' id='site' />
                    <div className="flex flex-col md:flex-row w-full justify-between gap-8">
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-purple-500 bg-white w-full p-4 py-1' type="text" name="username" id='username' />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-purple-500 bg-white w-full p-4 py-1' type="password" name="password" id='password' />
                            <span className='absolute right-[1px] top-[5px] cursor-pointer' onClick={showPass}>
                                <img ref={ref} className='p-1' width={28} src="icons/open.png" alt="open" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savePass} className='flex justify-center items-center bg-purple-600 hover:bg-purple-500 rounded-full px-8 py-2 gap-2 w-fit border-2 border-purple-900'>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover">
                        </lord-icon>
                        Save Password</button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No passwords to show</div>}
                    {passwordArray.length != 0 &&
                        <table className="table-fixed w-full rounded-md overflow-hidden mb-10">
                            <thead className='bg-purple-800 text-white'>
                                <tr>
                                    <th className='py-2'>Site</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-purple-200'>
                                {passwordArray.map((item, index) => {
                                    return <tr key={index}>
                                        <td className='py-2 border border-white text-center'>
                                            <div className="flex justify-center items-center gap-2">
                                                <a href={item.site} target='_blank' rel="noreferrer">{item.site}</a>
                                                <div className='lordiconCopy cursor-pointer size-6' onClick={() => { handleCopy(item.site) }}>
                                                    <lord-icon
                                                        style={{ width: "25px", height: "25px", paddingTop: "1px", paddingLeft: "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover">
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>

                                        <td className='py-2 border border-white text-center'>
                                            <div className="flex justify-center items-center">
                                                <span>{item.username}</span>
                                                <div className='lordiconCopy cursor-pointer size-6' onClick={() => { handleCopy(item.username) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "1px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover">
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center'>
                                            <div className="flex justify-center items-center">
                                                <span>{"*".repeat(item.password.length)}</span>
                                                <div className='lordiconCopy cursor-pointer size-6' onClick={() => { handleCopy(item.password) }}>
                                                    <lord-icon
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "1px", "paddingLeft": "3px" }}
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover">
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className='py-2 border border-white text-center'>
                                            <div className="flex justify-center items-center">
                                                <span className='cursor-pointer mx-1' onClick={() => { editPass(item.id) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/gwlusjdu.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px" }}>
                                                    </lord-icon>
                                                </span>
                                                <span className='cursor-pointer mx-1' onClick={() => { deletePass(item.id) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/oqeixref.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px" }}>
                                                    </lord-icon>
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                })}
                            </tbody>
                        </table>}
                </div>
            </div>
        </>
    )
}

export default Manager
