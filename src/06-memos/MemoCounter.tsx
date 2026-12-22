import { useCounter } from "@/hooks/useCounter"
import { useMemo } from "react";

const havyStuff = ( iterationNumber: number ) => {
    console.time('Havy stuff stared');

   for (let i = 0; i < iterationNumber; i++) {
   console.log('Ahi Vamos...')
    
   }

    console.timeEnd('Havy stuff stared');
    return `${iterationNumber} iteraciones realizadas`
};



export const MemoCounter = () => {
    const {counter, increment } = useCounter(40_000)
    const {counter:counter2, increment:increment2 } = useCounter(10)

    const myHavyValue =  useMemo(() => havyStuff(counter), [counter])





  return (   
    <div className='bg-gradient flex-col gap-4'>
        <h1 className="text-2xl font-bold">Memo - useMemo -{ myHavyValue } </h1>
        <hr />

        <h4>Counter: {counter}</h4>
        <h4>Counter2: {counter2}</h4>

        <button
            className="bg-blue-400 text-white px-4 rounded-md py-2 cursor-pointer"
            onClick={increment}
        >
            +1 
        </button>
        <button
            className="bg-blue-400 text-white px-4 rounded-md py-2 cursor-pointer"
            onClick={increment2}
        >
            +1 - counter2
        </button>

    </div>
  )

}
useCounter