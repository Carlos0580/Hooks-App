import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// import { HooksApp } from './HooksApp';
import './index.css';
// import { TrafficLight } from './01-useState/TraffitcLight';
// import { TraffitcLightWithEffect } from './02-useEffect/TraffitcLightWithEffect';
// import { TraffitcLightWithHook } from './02-useEffect/TraffitcLightWithHook';
// import { PokemonPage } from './03-examples/PokemonPage';
import { FocusScreen } from './04-useRef/FocusScreen';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <HooksApp /> */}
    {/* < TrafficLight /> */}
    {/* { <TraffitcLightWithEffect />}  */}
    {/* { <TraffitcLightWithHook />} */}
    {/* < PokemonPage /> */}
    { <FocusScreen />}
  </StrictMode>,
)
 

