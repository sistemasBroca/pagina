import {Route, Routes} from 'react-router-dom'
import IndexTienda from '../pages/tienda/indexTienda'

export default function AppRoutes(){
    return(
        <Routes>
            <Route path='/' element={<IndexTienda />}/>
        </Routes>
        
    )
}   