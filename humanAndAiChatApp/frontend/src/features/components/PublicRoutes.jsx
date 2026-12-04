import React from 'react'
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const PublicRoutes = () => {
  const {isAuthenticated , isLoading} = useSelector((state) => state.auth);

  if(isLoading){
    return <div>Loading...</div>
  }

  if(isAuthenticated){
    return <Navigate to={'/dashboard'} replace />
  }

  return (
    <Outlet />
  )
}

export default PublicRoutes