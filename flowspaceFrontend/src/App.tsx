  import SignIn from "./components/signin";
import SignUp from "./components/signup";
  import { BrowserRouter,Routes,Route,Navigate} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Workspaces from "./pages/Workspaces";
  function App(){
    return (
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signup"/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/signin" element={<SignIn/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/workspaces" element={<Workspaces/>}/>

      </Routes>
      
      </BrowserRouter>
      
    );
  }
  export default App;