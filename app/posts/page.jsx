import React from "react";
import Link from "next/link";
async function postsPage() {
  const toData = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: {
      revalidate: 60,
    },
  });

  const posts = await toData.json();
  console.log(posts);
  const postsJSX = posts.map((post) => {
    return (
      <Link
        href={`/posts/${post.id}`}
        style={{
          width: "70%",
        }}
      >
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
            {post.id} - {post.title}
          </h1>
          <p>{post.body}</p>
        </div>
      </Link>
    );
  });
  return (
    <div>
      <h1
        style={{
          display: "flex",
          justifyContent: "center",
          margin: "50px 0",
        }}
      >
        Posts Page
      </h1>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        {postsJSX}
      </div>
    </div>
  );
}

export default postsPage;
