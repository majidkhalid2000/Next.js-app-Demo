import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <div
        style={{
          width: "70%",
          margin: "200px auto",
          background: "#0ac5b2",
          padding: "20px",
        }}
      >
        <h1>This A demo Project I create it to Learn Next.js</h1>
        <div>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione earum
          beatae consequatur odio voluptatem eum placeat quae, non velit. Dicta
          quasi commodi fugit nemo beatae. Debitis aspernatur deleniti delectus
          magni.
        </div>
      </div>
    </>
  );
}
