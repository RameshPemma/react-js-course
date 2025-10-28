import Home from './Home';
import Createe from './Create';
import {BrowserRouter as Router, Route, Switch} from 'react-router-dom';
import {Link} from 'react-router-dom';
import BlogDetails from './BlogDetails';
import {BlogsList} from './BlogsList';
import PageNotFound from './PageNotFound';
const Navbar = () => {
    return(
        <Router>
        <nav className="navbar">
        <h1> Creating Dojo Blog </h1>
        <div className="links">
            <Link to = "/">home</Link>
            <Link to = "/create"> new blog </Link>
        </div>
        </nav>
        <div className="content">
            <Switch>
                <Route exact path ="/">
                    <Home />
                </Route>
                <Route exact path ="/create">
                    <Createe />
                </Route>
                <Route path ="/blogs/:id">
                    <BlogDetails />
                </Route>
                <Route path ="*">
                    <PageNotFound />
                </Route>
            </Switch>
        </div>
        </Router>
    )
}
export default Navbar;