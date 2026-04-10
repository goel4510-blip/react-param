function Postcard(){
      function Ap(){
        return([
  {
    id: 1,
    username: "dev_traveler",
    content: "Just finished my first React project!",
    likes: 24,
    comments: ["Great job!", "Keep it up!", "React is awesome."]
  },
  {
    id: 2,
    username: "chef_logic",
    content: "The secret to a perfect steak is the sear.",
    likes: 85,
    comments: ["Recipe please?", "Cast iron or grill?"]
  }
])}  
    return(
        <>
        {Ap().map(function(item){
           return(<h1>{item.username}<br></br><br></br>
           {item.content}<br></br><br></br>Likes: {item.likes}
           </h1>
           )
        })}
        </>
    )
}
export default Postcard