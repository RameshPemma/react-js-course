import { useParams, useHistory } from "react-router-dom/cjs/react-router-dom.min";
import useFetch from "./useFetch";

const BlogDetails = () => {

    const {id} = useParams();
    const {data : blogs, isPending, errorMessage} = useFetch('http://localhost:8000/blogs/' + id);
    const history = useHistory();

    const handleClick = () => {
        fetch('http://localhost:8000/blogs/' + blogs.id,{
            method : 'DELETE'
        })
        .then(() => {
            history.push('/');
        })
    }
    return(
        <div className = 'blog-Details'>
            {isPending && <div> Loading... </div>}
            {errorMessage && <div> {errorMessage} </div>}
            {blogs && (
                <article>
                    <h2>{blogs.title}</h2>
                    <p> Written by {blogs.author} </p>
                    <div>{blogs.likes}</div>
                    <button onClick = {handleClick}> Delete </button>
                </article>
            )}
        </div>
    )
}
export default BlogDetails;