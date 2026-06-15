import { createBrowserRouter, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import AddBook from "../pages/AddBook";
import BooksList from "../pages/BooksList";
import AddStudent from "../pages/AddStudent";
import DashboardLayout from "../layouts/DashboardLayout";
import StudentsList from "../pages/StudentsList";
import IssuedBooks from "../pages/IssuedBooks";
import IssueNewBook from "../pages/IssueNewBook";
import ReturnBook from "../pages/ReturnBook";
import ReturnBooks from "../pages/ReturnBooks";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />
  },

  {
    path: "/login",
    element: <Login />
  },

  {
    path: "/register",
    element: <Register />
  },

  {
    element: <DashboardLayout />,
    children: [
      {
        path: "/add-books",
        element: <AddBook />
      },
 
      {
        path: "/add-students",
        element: <AddStudent />
      },
      {
        path: "/students-list",
        element: <StudentsList />
      },
      {
        path: "/books-list",
        element: <BooksList />
      },
      {
        path: "/issued-books",
        element: <IssuedBooks />
      },
      {
        path: "/issue-new-book",
        element: <IssueNewBook />
      },
      {
        path: "/return-book",
        element: <ReturnBook />
      },
      {
        path: "/return-books",
        element: <ReturnBooks />
      }
    ]
  }
]);