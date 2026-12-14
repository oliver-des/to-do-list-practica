export const Boton = ({id, handleClickEliminar}) => {
  const handleClick = () => {
    handleClickEliminar(id)
  }

  return (
    <>
      <button onClick={handleClick}>Eliminar</button>
    
    </>
  )
}
