import React from 'react';
import { createBrowserRouter } from "react-router";
import Home from '../pages/Home/Home';
import Root from '../pages/Root/Root';
import Apps from '../pages/Apps/Apps';
import Install from '../pages/Install/Install';
import ErrorPage from '../pages/ErrorPage/ErrorPage'


 export const router = createBrowserRouter([
    {
    path: "/",
      Component: Root,
      errorElement: <ErrorPage></ErrorPage>,
      children: [
      {
         index: true,
         path:'/',
         Component: Home,
         loader: () => fetch('/apps.json'),
      },
      {
         path:'/Apps',
         Component: Apps,
         loader: () => fetch('/apps.json'),
      },
      {
         path:'/Installation',
         Component: Install,
      }
    ]
   },

    ]);
