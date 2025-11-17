import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page not-found-page">
      <div className="page__header">
        <h1>Page not found</h1>
        <p>The page you&apos;re looking for doesn&apos;t exist yet.</p>
        <button type="button" className="button button--primary" onClick={() => navigate('/')}>
          Return home
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;

