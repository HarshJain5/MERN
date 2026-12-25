
export const HomePage = () => {

    const isLoggedIn = true
    const role = "User"
    const isPremium = false
    1
    if(isLoggedIn){
        return <h1>Welcome</h1>
    }
    return <h1>Please login</h1>

    2
    switch(role){
    case  "Admin" : return <h1>Welcome, Admin</h1>
    case  "User" : return <h1>Welcome, User</h1>
    case  "Manager" : return <h1>Welcome, Manager</h1>
    default  : return <h1>Welcome, Guest</h1>  
    }
    return (
        // 3
        (isLoggedIn)  ? <h1>Welcome, User</h1> : <h1>Please login</h1>

        // 4
        // isLoggedIn || <h1>You are not logged in</h1>
       
        //5
        // isPremium && <h1>You are a premium user</h1>

 
    )



}
