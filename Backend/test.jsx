import { useCallback, useMemo } from "react";

function Dashboard({ users }) {

  //Memoize the filtered array so that it only recalculates if the users prop changes
  const activeUsers = useMemo(()=>{return users.filter(user => user.active)},[users]);

  const handleUserClick=useCallback((id)=>{
    handleClick(id);
  },[]); //Add dependency if handleclickdepends on outer scope state

  return (
    <>
      {activeUsers.map(user => (
        <UserCard
          key={user.id}
          user={{user }}
          onClick={handleUserClick}
        />
      ))}
    </>
  );
}