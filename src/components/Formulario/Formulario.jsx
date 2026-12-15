export const Formulario = ({dataCallback}) => {
    const handleSubmit = (event) => {
        event.preventDefault();

        const tarea = event.target.tarea.value.trim();
        const descripcion = event.target.descripcion.value.trim();

        dataCallback(tarea, descripcion);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="tarea" placeholder="tarea"/>
            <input type="text" name="descripcion" placeholder="descripcion"/>
            <input type="submit"/>
        </form>
    );
};