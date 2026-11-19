import { useContext } from "react"
import { UserContext } from "./UserProvider.jsx"

export default function useUser() {
  return useContext(UserContext)
}