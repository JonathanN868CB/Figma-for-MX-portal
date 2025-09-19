import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function MaintenancePlanning() {
  const navigate = useNavigate();
  
  useEffect(() => {
    // Redirect to the new planning hub
    navigate('/planning/hub', { replace: true });
  }, [navigate]);

  return null;
}