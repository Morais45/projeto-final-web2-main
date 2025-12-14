"use client";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    //referencia para a pagina de eventos (pagina principal)
    window.location.href = "/events";
  }, []);

  
}
