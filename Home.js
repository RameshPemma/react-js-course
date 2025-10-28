import { useState , useEffect} from "react";
import {BlogsList} from './BlogsList';
import useFetch from './useFetch';

const Home = () =>{

    const [firstName, setFirstName] = useState('Bunny');
    const [age, settingAge] = useState(10);


    // const handleClick = () => {
    //     setFirstName('Chinni');
    //     console.log('hey, I am learning ReactJs');
    // }
    // const handleClickAgain = (name) => {
    //     console.log('and My Name is' + name)
    //     settingAge('12');
// } 

    const {data: blogs, isPending, errorMessage} = useFetch('http://localhost:8000/blogs');
    // const handleDelete = (id) => {
    //     const newBlogs = blogs.filter(blog => blog.id !== id);
    //     newBlogss(newBlogs);
    // }
    return (
        <div className = "home"> 
        {/* <h2>Homepage</h2> 
        <p>{firstName} and his age is {age} </p>
        <button onClick ={handleClick}> click me</button>
        <p> {firstName}</p>
        <button onClick = { () => handleClickAgain('Ramesh')}> clicking Again </button> */}
        {/* <h1> All Blogs! </h1> */}
        {isPending && <div> Loading... </div>}
        {errorMessage && <div> {errorMessage} </div>}
        { blogs && <BlogsList blogs = {blogs} title = 'All Blogs!'/>}
        {/* <button onClick = { ()=> setFirstName('Sumanth')}> Change Name </button>
        <p> {firstName} </p> */}
        </div>
    )
}
export default Home;
