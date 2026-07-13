import { Toaster } from "react-hot-toast";
import WorkspacePage from "./pages/WorkspacePage";

const App = () => {
  return (
    <>
      <WorkspacePage />
      <Toaster position="bottom-center" />
    </>
  );
};
export default App;
