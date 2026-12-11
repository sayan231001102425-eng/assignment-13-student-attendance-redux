
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import App from "./App";
import "./index.css";
import "./App.css";

const store = configureStore({
  reducer: {
    attendance: (state = { students: [
      { id: 1, name: "Aarav Sharma", roll: "ST001", course: "BCA", present: true },
      { id: 2, name: "Priya Das", roll: "ST002", course: "BCA", present: true },
      { id: 3, name: "Rahul Roy", roll: "ST003", course: "BCA", present: false },
      { id: 4, name: "Ananya Sen", roll: "ST004", course: "BCA", present: true },
      { id: 5, name: "Rohan Gupta", roll: "ST005", course: "BCA", present: false },
      { id: 6, name: "Sneha Paul", roll: "ST006", course: "BCA", present: true },
    ] }, action) => {
      switch (action.type) {
        case "attendance/markPresent":
          return {
            ...state,
            students: state.students.map(s =>
              s.id === action.payload ? { ...s, present: true } : s
            )
          };
        case "attendance/markAbsent":
          return {
            ...state,
            students: state.students.map(s =>
              s.id === action.payload ? { ...s, present: false } : s
            )
          };
        default:
          return state;
      }
    }
  }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
