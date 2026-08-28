import { Outlet } from 'react-router-dom'
import './App.css'
import { NavigationBar } from './components/Navigation'

function App() {

    return(
        <>
        <NavigationBar />
        <Outlet />
        </>
    )
}

export default App