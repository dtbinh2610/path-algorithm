import "../assets/css/sidebar.css";
import { useEffect } from "react";
import axios from "axios";

import { useState } from "react";
export default function Sidebar({ setIsClicked }) {
  const [locations, setLocations] = useState(null);
  const [input, setInput] = useState("");
  // fetch data
  useEffect(() => {
    if (input !== "") {
      axios
        .get("http://localhost:5000/location")
        .then((res) => setLocations(res.data))
        .catch((err) => console.error(err));
    }
  }, [input]); // [input]
  const handleChange = (e) => {
    setInput(e.target.value);
  };

  return (
    <>
      <div id="sidebar">
        <Header
          setIsClicked={setIsClicked}
          locations={locations}
          input={input}
          setInput ={setInput}
          handleChange={handleChange}
        ></Header>
        {locations && input != "" && (
          <Body setInput={setInput} locations={locations} input={input}></Body>
        )}
      </div>
    </>
  );
}
function Header({setInput, setIsClicked, locations, handleChange, input }) {
  const getData = () => {
    if (Object.keys(locations).includes(input)) {
      console.log(locations[input]);
      setIsClicked(locations[input])
      setInput("")
      
    }
  };

  return (
    <>
      <div className="sidebar-header">
        <div className="search-container">
          <div className="input-group">
            <div className="input-item">
              <input
                type="text"
                id="end-point"
                className="input"
                placeholder="Nhập điểm đến"
                onChange={handleChange}
                value={input}
              />
              <div className="submit-container">
                <button onClick={getData} className="submit-btn">
                  <img
                    src="../src/assets/images/direction.png"
                    alt=""
                    className="icon"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function Body({ locations, input, setInput }) {
  var nameList = Object.keys(locations);

  let result = [];

  if (input !== "") {
    // filter which location relate to input
    result = nameList.filter((keyword) =>
      keyword.toLowerCase().includes(input.toLowerCase())
    );
  }

  return (
    <div className="sidebar-body">
      <div className="scroll-container">
        {result.map((loc, index) => {
          return <List setInput={setInput} key={index} name={loc}></List>;
        })}
      </div>
    </div>
  );
}
function List({ name, setInput }) {
  const handleClick = () => {
    setInput(name);
  };
  return (
    <>
      <div onClick={handleClick} className="address-container">
        <div className="address-detail">
          <p>{name}</p>
        </div>
      </div>
    </>
  );
}
//TODO
//use hashmap for search bar
