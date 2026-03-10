import {BrowserRouter,Router,Routes,Route} from "react-router-dom";
import Basic from "./02-03-2026/basic";
import ClassCom from "./10-03-2026/ClassCom";
import { LifeCycle } from "./10-03-2026/LifeCycle";
import Prop from "./10-03-2026/Prop";
import Counter from "./10-03-2026/Counter";
import Event from "./10-03-2026/Event";
import Conditional from "./10-03-2026/Conditional";

function App() {
  return (
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element ={<Basic/>} />
        <Route path="class" element={<ClassCom/>}/>
        <Route path="life" element={<LifeCycle/>}/>
        <Route path="prop" element={<Prop name="sanjay"/>}/>
        <Route path="count" element={<Counter/>}/>
        <Route path="event" element={<Event/>}/>
        <Route path="cond" element={<Conditional/>}/>
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
