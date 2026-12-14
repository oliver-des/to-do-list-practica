import { useReducer } from "react";
import { Formulario } from "../components/Formulario";
import { toDoReducer } from "../components/todoreduce";

const storage = []

export const ToDoListPage = () => {

    const init = () => {
        return storage
    }

    const [tareasState, dispatch] = useReducer(toDoReducer, [], init)

    const handleFormData = (tarea, description) => {
        // console.log(tarea);
        // console.log(description);
        if(!tarea) {
            return
        }


        const action = {
            type: 'Crear tarea',
            payload: {
                id: Date.now() ,
                tarea,
                description
            }
        }

        dispatch(action)


    };

    return (
        <>
            <h1>Practica ToDoList</h1>
            <div>
                <Formulario dataCallback={handleFormData}/>
                {/*componente tareas*/}
            </div>
        </>
    );
};