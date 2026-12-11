"use client"

import { ReactNode } from "react"
import { Provider } from "jotai"

type Props = {
  children: ReactNode
}

export default function Recoil({ children }: Props) {
  return <Provider>{children}</Provider>
}
