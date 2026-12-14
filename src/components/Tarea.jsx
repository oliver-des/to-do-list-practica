import "./Tarea.css"

export const Tarea = ({ tarea, description, done }) => {
    return (
        <>
            <li className={done ? "li-done" : "li-notdone"}>
                {tarea} -- {description}
            </li>
        </>

    )
}
