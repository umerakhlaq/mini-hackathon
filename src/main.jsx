import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
// import App from "./crudapp";
// import App from "./open";
import App from "./App";
import "./index.css";
import Home from './pages/Home';

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
    {/* <Home />   */}
  </BrowserRouter>
);
