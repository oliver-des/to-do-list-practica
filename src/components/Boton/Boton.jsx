import "./Boton.css"

export const Boton = ({name, id, className, handleClickCallback}) => {
  const handleClick = () => {
    handleClickCallback(id)
  }

  return (
    <>
      <button className={className} onClick={handleClick}>{name}</button>
    </>
  )
}
