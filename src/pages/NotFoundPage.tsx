import { useEffect } from "react";
import { useNavigate } from "react-router";

function NotFoundPage() {
  const navigate = useNavigate();

  const isAuth = false;

  useEffect(() => {
    // setTimeout(() => {
    //   navigate("/");
    // }, 1000);

    if (isAuth) {
      navigate('/');
    }
  }, []);

  return <div>К сожалению, страница не найденa 404</div>;
}

export default NotFoundPage;
