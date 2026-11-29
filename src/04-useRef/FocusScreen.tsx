import { useRef } from "react"

export const FocusScreen = () => {

    const inputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        console.log( inputRef.current?.value)
        // inputRef.current?.focus()
        inputRef.current?.select()
    }

  return (
    <div className="bg-gradient flex flex-col gap-4">
        <h1 className="text-2xl font-thin text-amber-100">Focus Screen</h1>
        

        <input 
            ref={inputRef}
            type="text"
            className="bg-blue-200 text-black px-4 py-2 rouded-md"
            autoFocus
        />

        <button 
            onClick={handleClick}
            className="bg-emerald-500 text-mist-950 px-4 py-2 rounded-md cursor-pointer">Set Focus
        </button>
    
    </div>)
}
   