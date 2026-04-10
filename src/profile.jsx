import { useParams } from "react-router-dom";
function Pro(){
  let {id}=useParams();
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
];
const user = users.find(function(ut){
  return(ut.id==Number(id))
})
  return(

    <>
   <h1>{user.name}</h1>
      <h2>{user.email}</h2>

      <h3>Posts:</h3>
      {user.posts.map((post, index) => (
        <p key={index}>{post}</p>
      ))}
    </>
  )
}

export default Pro