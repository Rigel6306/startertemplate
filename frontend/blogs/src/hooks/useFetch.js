
import { useState } from "react";

const useFetch = ()=>{

    const [isLoading,setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false);

    const fetchData =(URL)=>{

        setIsLoading(true)
        setIsError(true)

        fetch(URL).then(res=>{
            return res.json()
        }).then((data)=>{
            console.log(data)
        })
        .catch(err=>{
            console.log(err)
        })

    }

    const postData = (blogData)=>{
           setIsLoading(true)
           setIsError(true)
           const payload = JSON.stringify(blogData)

           fetch('http://localhost:5000/blogs/addBlog',{
            method:"POST",
            headers:{
                "Content-Type":"Application/Json",
                "Accept":"Application/Json"
            },
            body:payload
           })

    }

    return {fetchData,postData,isLoading,isError}



}

export default useFetch