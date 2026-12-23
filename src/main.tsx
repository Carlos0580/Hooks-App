import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';

// import { HooksApp } from './HooksApp';
// import { TrafficLight } from './01-useState/TraffitcLight';
// import { TraffitcLightWithEffect } from './02-useEffect/TraffitcLightWithEffect';
// import { TraffitcLightWithHook } from './02-useEffect/TraffitcLightWithHook';
// import { PokemonPage } from './03-examples/PokemonPage';
// import { FocusScreen } from './04-useRef/FocusScreen';
// import { TasksApp } from './05-useReducer/TaskApp';
// import { ScrambleWords } from './05-useReducer/ScrambleWords';
// import { MemoHook } from './06-memos/MemosHook';
// import { MemoCounter } from './06-memos/MemoCounter';
// import { InstagromApp } from './07-useOptimistic/InstagromApp';



import './index.css';
import { ClientInformation } from './08-use-suspense/ClientInformation';
import { getUserAction } from './08-use-suspense/api/get-user.action';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster />

    {/* <HooksApp /> */}
    {/* < TrafficLight /> */}
    {/*  <TraffitcLightWithEffect />  */}
    {/*  <TraffitcLightWithHook /> */}
    {/*  PokemonPage /> */}
    {/*  <FocusScreen /> */}
    {/*  <TasksApp /> */}
    {/*  <ScrambleWords /> */}
    {/*  <MemoHook /> */}
    {/* <MemoCounter/> */}
    {/* <InstagromApp/> */}

    <Suspense
      fallback={
        <div className='bg-gradient flex flex-col'>
          <h1 className='text-2xl'>Cargando</h1>
        </div>
      }
    >
      <ClientInformation getUser={getUserAction(1001)} />

    </Suspense>
  </StrictMode>,
)


