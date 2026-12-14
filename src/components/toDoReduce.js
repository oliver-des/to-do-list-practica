export const toDoReducer = (state = [], action) => {

    switch (action.type) {
        case 'Crear tarea' :
        return [...state, action.payload]
    }



}