import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";
import { fetch } from "@tauri-apps/plugin-http";

import Titlebar from "./components/titleBar/titleBar";

import "./App.scss";

const API_URL = (import.meta.env.API_URL || "localhost:8080").trim();

const [message, setMessage] = useState("");

const testServer = async () => {
  try{
    const response = await fetch(`${API_URL}/health`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok){
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const json = await response.json();
    setMessage(json)
  } catch(error){
    console.error("Ошибка получения данных. Возможно сервер не работает: ", error);
  }
}

useState(() => {
  testServer();
}, [])

export default function App() {
  return(
    <>
      <div>{message}</div>
    </>
  )
}
