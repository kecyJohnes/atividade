import { Link } from "react-router-dom"
import Style from './navigation.module.css'


export const NavigationBar = ()=>{
    return(
        <nav className={Style.navigationBar}>
            <Link to='Dados' className={Style.dado}>Dados</Link>
            <Link to='Imagem' className={Style.image}>Imagem</Link>
        </nav>
    )
}
