interface Props {
    title: string
}




export const MyTitle = ({title}: Props) => {

        console.log( 'MyTitle re-render' );

  return (<h1 className="text-3xl text-blue-500">{title}</h1>)
}
