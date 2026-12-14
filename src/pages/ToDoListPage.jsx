import { useReducer } from "react";
import { Formulario } from "../components/Formulario";
import { toDoReducer } from "../components/toDoReducer";
import { Tarea } from "../components/Tarea";
import { Boton } from "../components/Boton";

let storage = []

export const ToDoListPage = () => {

    const init = () => {
        return storage
    }

    const [tareasState, dispatch] = useReducer(toDoReducer, [], init)

    const handleFormData = (tarea, description) => {
        // console.log(tarea);
        // console.log(description);
        if (!tarea) {
            return
        }


        const action = {
            type: 'Crear tarea',
            payload: {
                id: Date.now(),
                tarea,
                description
            }
        }

        dispatch(action)

        storage = tareasState

        console.log(storage)
    };

    const handleClickEliminar = (id) => {

        const newAction = {
            type: 'Eliminar tarea',
            payload: {
                id
            }
        }

        dispatch(newAction)


    }

    return (
        <>
            <h1>Practica ToDoList</h1>
            <div>
                <Formulario dataCallback={handleFormData} />
                {/*componente tareas*/}
                <ul>
                    {tareasState.map(({ id, tarea, description }) => {
                        return (
                            <div key={id}>

                                <Tarea tarea={tarea} description={description} />
                                <Boton  name = {'name'}/>
                                <Boton id = {id} handleClickEliminar = {handleClickEliminar}/>
                                
                            </div>
                        )
                    })}
                </ul>
            </div>
        </>
    );
};