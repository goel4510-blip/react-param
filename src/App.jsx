import Pro from "./profile"
import Ap from "./p"
import {Routes,Route} from "react-router-dom"
function App(){
return(
  
      <Routes>
      <Route path="/" element={<Ap />}>
        <Route path="/users/:id" element={<Pro />} />
      </Route>
    </Routes>

  
)
}
export default App