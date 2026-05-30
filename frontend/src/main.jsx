import React from 'react'
import  ReactDOM  from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import GridBackground from './components/ui/GridBackground.jsx'
import { ApolloClient, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

const client = new ApolloClient({
  uri: "https://localhost:4000/graphql",
  cache: new InMemoryCache(), // Cache configuration
  credentials: "include", // Ensure cookies are sent with requests
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <GridBackground >
      <App />
      </GridBackground>
    </BrowserRouter>
  </React.StrictMode>
)
