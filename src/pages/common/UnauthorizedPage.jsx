import { Link } from "react-router-dom";

const UnauthorizedPage = () => {
  return (
    <section className="empty-screen">
      <h1>Unauthorized</h1>
      <p>You do not have permission to open this page.</p>
      <Link className="button" to="/">
        Go Home
      </Link>
    </section>
  );
};

export default UnauthorizedPage;
