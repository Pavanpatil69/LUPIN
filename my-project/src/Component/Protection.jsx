import React from 'react'
import { Navigate } from 'react-router-dom'

const Protection = ({ children }) => {

    const isAuthenticated = localStorage.getItem("Authentication")

    if(isAuthenticated !== "true"){
        return <Navigate to="/" replace/>
    }

    return children
}

export default Protection
