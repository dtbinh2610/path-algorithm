import "../src/assets/css/global.css";
import VietnamMap from "./component/Map";
import {useState} from 'react'

import Sidebar from "./component/Sidebar";

function App() {
  const [isClicked, setIsClicked] = useState(null);
  return (
    <>
      <VietnamMap isClicked={isClicked}>
        <Sidebar setIsClicked={setIsClicked}></Sidebar>
      </VietnamMap>
    </>
  );
}

export default App;
