import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <section className="empty-screen">
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="button" to="/">
        Back to Home
      </Link>
    </section>
  );
};

export default NotFoundPage;
