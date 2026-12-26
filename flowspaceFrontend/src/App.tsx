  import SignIn from "./components/signin";
import SignUp from "./components/signup";
import { BrowserRouter,Routes,Route,Navigate} from "react-router-dom";
import Workspaces from "./pages/Workspaces";
import WorkspaceDashboard from "./components/workspace/WorkspaceDashboard";
import ProjectDetails from "./pages/ProjectDetails";
  function App(){
    return (
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signup"/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/signin" element={<SignIn/>}/>
        <Route path="/workspaces" element={<Workspaces/>}/>
        <Route path="/workspaces/:workspaceId" element={<WorkspaceDashboard/>}/>
        <Route path="/workspaces/:workspaceId/projects/:projectId" element={<ProjectDetails />}/>

      </Routes>
      
      </BrowserRouter>
      
    );
  }
  export default App; 