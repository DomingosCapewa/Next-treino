'use client'

import { useState } from "react";

export default function Template(props:any) {
  const [data] = useState(new Date().toLocaleTimeString());

  return (
    <div className="border-8 border-green-50 p-8">
      <span>{data}</span>
      <main>{props.children}</main> {/* children é o conteúdo que vem de fora, passado como props */}
    </div>
  )
}