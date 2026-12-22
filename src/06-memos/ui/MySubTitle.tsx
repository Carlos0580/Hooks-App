import React from "react";

interface Props {
    subtitle: string;

    callMyAPI: () => void;
}

// import React from 'react'

export const MySubTitle = React.memo(({subtitle, callMyAPI }: Props ) => {
    console.log( 'MySubTitle re-render' );


  return (
    <>
    
        <h6 className="text-2xl text-red-500">{subtitle}</h6>
    
        <button
         className="bg-purple-500 text-white px-2 py-1 rounded-md cursor-pointer"
         onClick={callMyAPI}
         >
           Llamar a funcion </button>
    
    
    </> 
  );
});
