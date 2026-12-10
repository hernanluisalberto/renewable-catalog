"use client";

import { useState } from "react";

export default function Welcome() {

  const [message] = useState("¡Bienvenido a TodoEncargoAqui!");

  return (
    <h2 className="text-xl font-bold">
      {message}
    </h2>
  );
}
