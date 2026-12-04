import { useState } from "react"
import { useDispatch} from "react-redux"
import {setUser ,setError ,setLoading} from "../services/auth.slice"
import {registerApi ,loginApi, logoutApi ,getmeApi} from "../apis/auth.api"



export const useAuth =  ()=>{
    const disptch = useDispatch();

    // handle user register 

    const handleRegister = async(userData) =>{
        try {
            disptch(setLoading(true));

            const response = await registerApi(userData);
            console.log("respoonse" , response);
            
            if(response?.success){
                disptch(setUser(response?.data))    
            }

            return response

        } catch (error) {
            console.log("error register hook",error);
            disptch(setError(error.response?.data?.error))
        }finally{
            disptch(setLoading(false))
        }
    }


    // handler user login
    const handleLogin = async(loginData) =>{
        
        try {
            disptch(setLoading(true));

            const response = await loginApi(loginData);
            console.log("data" , response.success);
            if(response?.success){
                disptch(setUser(response?.user))
            }           
            return response
        } catch (error) {
            console.log("error in auth hook:", error);
            disptch(setError(error.response?.data?.error))   
        }finally{
            disptch(setLoading(false))
        }
    }


    // handle logout user

     const handleLogout = async() =>{
        try {
            disptch(setLoading(true));

            const response = await logoutApi();
            console.log("data" , response);
            if(response?.success){
                disptch(setUser(null))
            }    
            return response       
        } catch (error) {
            console.log("error in auth hook:", error);
            disptch(setUser(null))  
            disptch(setError(error.response?.data?.error))   
        }finally{
            disptch(setLoading(false))
        }
    }  

    // getme handler

     const handleGetme = async() =>{
        try {
            disptch(setLoading(true));

            const response = await getmeApi();
            console.log("getme response", response);
            console.log("getme response data", response.data);
            if(response?.success){
                disptch(setUser(response?.data))
            }           
            return response
        } catch (error) {
            console.log("error in auth hook:", error);
            disptch(setUser(null))
            disptch(setError(error.response?.data?.error))   
        }finally{
            disptch(setLoading(false))
        }
    }

   return { handleRegister , handleLogin , handleLogout , handleGetme}
    
  
}