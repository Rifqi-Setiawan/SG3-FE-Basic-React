import React, { useEffect } from "react";
import Clock from "./components/clock.jsx";
import Header from "./components/header.jsx";
import Counter from "./components/counter.jsx";
import SearchableList from "./components/searchableList.jsx";

export default function App() {
  useEffect(() => {
    console.log("App mounted"); 
  }, []);

  return (
    <>
        <Header />
        <hr />
        <Clock />
        <hr />
        <Counter />
        <hr />
        <SearchableList />
    </>
  );
}
