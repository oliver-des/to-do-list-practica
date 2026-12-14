export const toDoReducer = (state = [], action) => {

    switch (action.type) {
        case 'Crear tarea' :
        return [...state, action.payload]

        case 'Eliminar tarea' :
        return state.filter((tarea) => {
            return tarea.id !== action.payload.id
        })
    }



}