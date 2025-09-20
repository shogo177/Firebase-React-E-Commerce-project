import { useAuth } from "../contexts/AuthContext";
export default function LogoutBtn(){
  const { logout } = useAuth();
  return <button onClick={()=>logout()}>Logout</button>;
}
