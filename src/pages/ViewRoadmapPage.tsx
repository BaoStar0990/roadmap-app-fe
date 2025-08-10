import { useNavigate, useParams } from "react-router-dom";

function ViewRoadmapPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const handleEditRoadmap = () => {
    navigate(`/roadmap/edt/${id}`);
  };
  return (
    <div>
      <button onClick={handleEditRoadmap}>Edit</button>
    </div>
  );
}

export default ViewRoadmapPage;
