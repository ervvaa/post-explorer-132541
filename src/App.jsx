import './App.css'
import {useEffect, useState} from "react";

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to fetch posts.");
          }
          return response.json();
        })
        .then((data) => {
          setPosts(data)
          setLoading(false);
        })
        .catch((error) => {
          setError(error.message)
          setLoading(false);
        })
  }, [])
  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return <div>
    <h1>Post Explorer</h1>

    {posts.map(post => (
        <div key={post.id}>
          <p>ID: {post.id}</p>
          <p>User ID: {post.userId}</p>
          <p>Title: {post.title}</p>
          <p>Body: {post.body}</p>
        </div>
    ))}
  </div>
}
export default App
