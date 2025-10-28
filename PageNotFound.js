import {Link} from 'react-router-dom';
const PageNotFound = () => {
    return(
        <div className = "page-not-found">
        <h2> Sorry </h2>
        <p> Sorry that Page cannot be Found </p>
        <Link to ="/"> Back to HomePage... </Link>
        </div>
    )
}
export default PageNotFound;