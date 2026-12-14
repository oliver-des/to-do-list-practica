export const toDoReducer = (state = [], action) => {

    switch (action.type) {
        case 'Crear tarea' :
        return [...state, action.payload]

        case 'Eliminar tarea' :
        return state.filter((tarea) => {
            return tarea.id !== action.payload.id
        })

        case 'Cambiar tarea' :
            return state.map((tarea) => {
                if (tarea.id === action.payload.id) {
                    return {...tarea, done: !tarea.done};
                }
                return tarea;
            });

        default:
            return state;
    }



}