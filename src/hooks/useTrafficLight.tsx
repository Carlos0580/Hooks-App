import { useEffect, useState } from "react";

const colors = {
  red: 'bg-red-500 animate-pulse',
  yellow: 'bg-yellow-500 animate-pulse',
  green: 'bg-green-500 animate-pulse',
};

export const useTrafficLight = () => {

  type TrafficLightColor = keyof typeof colors

  const [light, setlight] = useState<TrafficLightColor>('red');
  const [countDown, setcountDown] = useState(5)


  // countDown effect
  useEffect(() => {
    if (countDown === 0) return

    const intervalId = setInterval(() => {
      setcountDown(prev => prev - 1)
    }, 1000);

    return () => {
      clearInterval(intervalId)
    }

  }, [countDown])


  // Change light color effect
  useEffect(() => {
    if (countDown > 0) return

    setcountDown(5)
    if (light === 'red') {
      setlight('green');
      return;
    }

    if (light === 'yellow') {
      setlight('red');
      return;
    }

    if (light === 'green') {
      setlight('yellow');
      return;
    }

    return;



  }, [countDown, light])


  return {
    // Props
    countDown,
    light,
    colors,

    // Computed
    porcentage: (countDown / 5) * 100,
    greenLight:   light === 'green'   ? colors.green :'bg-gray-500',
    redLight:     light === 'red'     ? colors.red :'bg-gray-500',
    yellowLight:  light === 'yellow'  ? colors.yellow :'bg-gray-500',

  }

}
