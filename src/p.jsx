import {Link,Outlet} from "react-router-dom"
function Ap(){
   const users = [
  {
    id: 101,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    posts: [
      "Learning React Router is fun!",
      "Just built my first React app 🚀"
    ]
  },
  {
    id: 102,
    name: "Priya Verma",
    email: "priya@example.com",
    posts: [
      "JavaScript is powerful 💡",
      "Exploring useParams hook today"
    ]
  },
  {
    id: 103,
    name: "Amit Singh",
    email: "amit@example.com",
    posts: [
      "Frontend development is amazing!",
      "Working on a social media project"
    ]
  }
]
return(
  <>
  <nav> 
     <Link to="/">Home</Link>
    {users.map(function(items){
      return(<Link to={`/users/${items.id}`}>{items.name}</Link>)
    })}
  </nav>
  <Outlet/>
  </>
)
}
export default Ap