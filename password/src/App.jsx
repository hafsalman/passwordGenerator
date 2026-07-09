import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [char, setChar] = useState(false)
  const[pass, setPass] = useState("")

  //useRef Hook
  const passRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let password = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (number) str += "1234567890"
    if (char) str += "!@#$%^&*-_+=[]{}~`"

    for (let i=1; i<=length; i++)
    {
      let character = Math.floor(Math.random() * str.length + 1)

      password += str.charAt(character);
    }

    setPass(password)
  }, [length, number, char, setPass])

  const copyPassToClipboard = useCallback(() => {
    passRef.current?.select();
    window.navigator.clipboard.writeText(pass)
  }, [pass])

  useEffect(() => {
    passwordGenerator()
  }, [length, number, char, passwordGenerator])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800'>
        <h1 className='text-center text-white my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text" value={pass} className='outline-none w-full py-1 px-3' placeholder='Password' readOnly ref={passRef}/>
          <button onClick={copyPassToClipboard} className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>Copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range" min={6} max={100} value={length} className='cursor-pointer' onChange={(e) => {setLength(e.target.value)}}/><label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={number} id="numberInput" onChange={() => { setNumber((prev) => !prev);}} /> <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={char} id="charInput" onChange={() => { setChar((prev) => !prev);}} /> <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App