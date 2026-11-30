import axios from "../APi/axiosConfig";
import { toast } from "react-toastify";



export const asyncCurrentUser = async () => {
    try{ 
        const user = await axios("/auth/me")
        if(user) return user;
        else console.log("user not logged in!");
        
    }catch(error){
        console.log(error);
    }
}

export const asyncLogOutUser = async () =>{
    try{    
        const response = await axios("/auth/logout");
        
        if (response.status === 200) {
            setuserData(null);
            localStorage.removeItem('userData');
            navigate("/login", { replace: true });
            setPlaylists([]);
        }
        toast.success("user Logged out sucessfully");
    }catch(error){
        console.log(error);
    }
}

export const asyncLoginUser = async (user) => {
    try{

        const res = await axios.post(`/auth/login` , user) ;
        // console.log("login " , res.data.user);
        let userdetails = res.data.user ;
        if(userdetails){
            toast.success("user login sucessfully");
            localStorage.setItem('userData', JSON.stringify(userdetails));
            return userdetails ;
        }else{
            toast.error("wrong email or password");
        }
    }catch(error){
        console.log(error);
    }
    
}

export const asyncRegisterUser = async (user) => {
    try{
       const res = await axios.post("/auth/register/" , user);
       console.log(res);
       
       toast.success("user registered sucessfully");
       return res.data.user;
    }catch(error){
         toast.error("user registration failed");
         console.log("con",error);
    }
}

