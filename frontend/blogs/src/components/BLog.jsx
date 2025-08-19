import { useEffect } from 'react';
import useFetch from '../hooks/useFetch'

const Blog = () => {

  const {fetchData,postData,isLoading,isError} = useFetch()

  useEffect(()=>{

    fetchData('http://localhost:5000/blogs/getBlogs')

  },[])

const blogData = {

  author:"Charitha Iravana",
  blogContent:" lorem Ipsum",
  createdAt:"2025-06-15"

}

const handleClick = ()=>{
     
    postData(blogData)

  }
  

    return (
        <>
        <p>Blogs</p>

        <button onClick={handleClick}>Post Data</button>
        </>
      );
}
 
export default Blog;