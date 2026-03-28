import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseAPI, resourceAPI } from '../services/api';
import './CourseDetails.css';

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourseDetails();
    fetchResources();
  }, [id]);

  const fetchCourseDetails = async () => {
    try {
      const response = await courseAPI.getById(id);
      setCourse(response.data);
    } catch (err) {
      setError('Failed to load course details');
    }
  };

  const fetchResources = async () => {
    try {
      const response = await resourceAPI.getByCourseId(id);
      setResources(response.data);
    } catch (err) {
      console.error('Failed to load resources');
    } finally {
      setLoading(false);
    }
  };

  const getResourceIcon = (type) => {
    return type === 'video' ? '🎥' : '📝';
  };

  if (loading) {
    return <div className="loading-container">Loading...</div>;
  }

  if (error || !course) {
    return <div className="error-container">{error || 'Course not found'}</div>;
  }

  return (
    <div className="course-details-container">
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="navbar-title">📚 AI Learning Platform</h1>
          <button onClick={() => navigate('/dashboard')} className="back-btn">
            ← Back to Dashboard
          </button>
        </div>
      </nav>

      <div className="course-details-content">
        <div className="course-header">
          <div className="course-icon-large">📖</div>
          <h2 className="course-title-large">{course.title}</h2>
          <p className="course-description-large">{course.description}</p>
        </div>

        <div className="resources-section">
          <h3 className="resources-title">📋 Course Resources</h3>

          {resources.length === 0 ? (
            <div className="no-resources">No resources available yet</div>
          ) : (
            <div className="resources-list">
              {resources.map((resource) => (
                <div key={resource.id} className="resource-item">
                  <div className="resource-icon">
                    {getResourceIcon(resource.type)}
                  </div>
                  <div className="resource-info">
                    <span className="resource-type">
                      {resource.type === 'video' ? 'Video' : 'Note'}
                    </span>
                    <p className="resource-content">{resource.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
