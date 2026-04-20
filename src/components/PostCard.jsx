function PostCard({post}){
    return (
        <div>
            <p>ID: {post.id}</p>
            <p>User ID: {post.userId}</p>
            <p>Title: {post.title}</p>
            <p>Body: {post.body}</p>
        </div>
    )
}
export default PostCard;