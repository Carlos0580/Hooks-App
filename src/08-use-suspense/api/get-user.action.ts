

export interface User {
    id: string;
    name: string;
    location: string;
    role: string;
};

export const getUserAction = async (id: number ) =>{
    await new Promise( res => setTimeout(res, 2000));
        
  return {
    id: id,
    name: 'Carlos Jesus Sanchez Gonzalez',
    location: 'Santo Domingo',
    role: 'Estudiante de Software',
  }

}