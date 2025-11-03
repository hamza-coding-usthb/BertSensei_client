import { Outlet, Navigate } from 'react-router-dom';
import { useUser } from '/home/hamza/react_tma/client/src/contexte/UserContext';

export default function PrivateRoute() {
  const { user: currentUser } = useUser();
  console.log('PrivateRoute: currentUser is:', currentUser);
  return currentUser ? <Outlet /> : <Navigate to='/signin' />;
}