import { Link } from "react-router-dom";

export const BlogsList = ({blogs, title, handleDelete}) => {
    return(
        <div className = 'BlogsList'>
            <h1>{title}</h1>
            {blogs.map((blog) => (
            <div className = "blog-preview" key ={blog.id}>
                <h2>{blog.title}</h2>
                <Link to = {`/blogs/${blog.id}`}>
                <p> created by {blog.author} </p>
                <p> likes {blog.likes} </p>
                </Link>
                {/* <button onClick = {() => handleDelete(blog.id)}> delete me </button> */}
            </div>
        ))}
        </div>
    );
}
