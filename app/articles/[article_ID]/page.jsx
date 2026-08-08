export const metadata = {
  title: "article Page",
};
const ShowArticlePage = (props) => {
  console.log(props);
  <h1>{props.params}</h1>;
  return (
    <div>
      <h1>Show Article</h1>
      <h1>{props.params.article_ID}</h1>
    </div>
  );
};

export default ShowArticlePage;
