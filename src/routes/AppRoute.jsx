import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import { Dados } from "../pages/Dados";
import { Imagem } from "../pages/Imagem";





export const AppRoute = createBrowserRouter([
    {path:'/',element:<App />,children:[
        {index:true,element:<Dados />},
        {path:'Dados',element:<Dados />},
        {path:'Imagem',element:<Imagem />}
    ]}
    
])