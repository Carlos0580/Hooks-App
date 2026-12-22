import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// import { HooksApp } from './HooksApp';
// import { TrafficLight } from './01-useState/TraffitcLight';
// import { TraffitcLightWithEffect } from './02-useEffect/TraffitcLightWithEffect';
// import { TraffitcLightWithHook } from './02-useEffect/TraffitcLightWithHook';
// import { PokemonPage } from './03-examples/PokemonPage';
// import { FocusScreen } from './04-useRef/FocusScreen';
// import { TasksApp } from './05-useReducer/TaskApp';
// import { ScrambleWords } from './05-useReducer/ScrambleWords';
// import { MemoHook } from './06-memos/MemosHook';
import { MemoCounter } from './06-memos/MemoCounter';


import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <HooksApp /> */}
    {/* < TrafficLight /> */}
    {/* { <TraffitcLightWithEffect />}  */}
    {/* { <TraffitcLightWithHook />} */}
    {/* < PokemonPage /> */}
    {/* { <FocusScreen />} */}
    {/* { <TasksApp />} */}
    {/* { <ScrambleWords />} */}
    {/* { <MemoHook />} */}
    {<MemoCounter/>}
  </StrictMode>,
)
 

