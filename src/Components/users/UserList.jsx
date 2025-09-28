import React, {useEffect, useState} from "react";
import userApi from "../../api/userApi";

export default function UserList(){
  const [users,setUsers] = useState([]);
  useEffect(()=>{
    (async()=>{
      try{
        const data = await userApi.list();
        setUsers(data);
      }catch(e){console.error(e)}
    })();
  },[]);
  return (
    <div className="container">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <h2 style={{color:"var(--primary)"}}>Users</h2>
      </div>
      <div className="card">
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead style={{textAlign:"left",borderBottom:"1px solid rgba(0,0,0,.06)"}}>
            <tr>
              <th style={{padding:10}}>Name</th><th>Email</th><th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u=>(
              <tr key={u.id} style={{borderBottom:"1px solid rgba(0,0,0,.04)"}}>
                <td style={{padding:10}}>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role || "user"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
