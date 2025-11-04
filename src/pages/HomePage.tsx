import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();
  const handleViewRoadmap = () => {
    navigate("/roadmap/roadmap-01");
  };
  return (
    <div>
      <button onClick={handleViewRoadmap}>Roadmap 01</button>
    </div>
  );
}

export default HomePage;
