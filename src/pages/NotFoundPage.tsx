import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>The page you are looking for could not be found.</p>
      <Link to="/">Continue shopping</Link>
    </section>
  );
}
