import { useReducer, useEffect } from "react";
import { Formulario } from "../components/Formulario/Formulario.jsx";
import { toDoReducer } from "../hooks/toDoReducer.js";
import { Tarea } from "../components/Tarea/Tarea.jsx";
import { Boton } from "../components/Boton/Boton.jsx";

let storage = []

const STORAGE_TAREAS = "tareas";

export const ToDoListPage = () => {

    const init = () => {
        return JSON.parse(localStorage.getItem(STORAGE_TAREAS)) || [];
    }

    const [tareasState, dispatch] = useReducer(toDoReducer, [], init)

    useEffect(() => {
        localStorage.setItem(STORAGE_TAREAS, JSON.stringify(tareasState));
    }, [tareasState]);

    const handleFormData = (tarea, description) => {
        if (!tarea) {
            return
        }

        const action = {
            type: 'Crear tarea',
            payload: {
                id: Date.now(),
                tarea,
                description,
                done: false
            }
        }

        dispatch(action)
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

    const handleClickDone = (id) => {
        const newAction = {
            type: 'Cambiar tarea',
            payload: {
                id
            }
        }

        dispatch(newAction);
    };

    return (
        <>
            <h1>Practica ToDoList</h1>
            <div>
                <Formulario dataCallback={handleFormData} />
                {/*componente tareas*/}
                <ul>
                    {tareasState.map(({ id, tarea, description, done }) => {
                        return (
                            <div key={id}>

                                <Tarea tarea={tarea} description={description} done={done} />
                                <Boton name = {done ? "Finalizado" : "Pendiente"} id = {id} className = {done ? "boton-finalizado" : "boton-pendiente"} handleClickCallback = {handleClickDone}/>
                                <Boton name = {"Eliminar"} id = {id} className = {"boton-eliminar"} handleClickCallback = {handleClickEliminar}/>
                                
                            </div>
                        )
                    })}
                </ul>
            </div>
        </>
    );
};