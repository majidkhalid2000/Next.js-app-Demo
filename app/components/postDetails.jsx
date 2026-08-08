async function PostDetails({ postId }) {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });

  const toData = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
    {
      next: {
        revalidate: 120,
      },
    },
  );

  const post = await toData.json();

  return (
    <div>
      <div
        style={{
          width: "100%",
          background: "white",
          padding: "10px",
          borderRadius: "10px",
          color: "black",
          marginTop: "20px",
        }}
      >
        <h1>
          {" "}
          {postId} - {post.title}
        </h1>
        <hr />
        <p>{post.body}</p>
      </div>
    </div>
  );
}

export default PostDetails;
