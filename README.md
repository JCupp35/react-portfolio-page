# Portfolio Page

## Overview
The **Portfolio Page** is a single-page React application built with JSX as part of the *Advanced React* course on Coursera. The app showcases a personal portfolio for a frontend developer, featuring a header with social media links, a landing section with an avatar and bio, a projects section with cards in a grid, and a contact form. It leverages Chakra UI for styling, Formik and Yup for form handling and validation, and a custom hook for form submission, demonstrating advanced React techniques for building a professional-looking page.

## Functionality
The app consists of four main sections:
- **Header**: A fixed header with social media links (e.g., GitHub, LinkedIn) on the left and internal navigation links to "Projects" and "Contact Me" on the right. The header animates (slides up when scrolling down, slides down when scrolling up) using `useRef` and `useEffect`.
- **Landing Section**: Displays an avatar, a greeting ("Hello, I am Pete!"), and a brief bio ("A frontend developer specialized in React").
- **Projects Section**: Shows a grid of project cards, each with an image, title, description, and a "See more" link with an arrow icon.
- **Contact Me Section**: Features a form with fields for name, email, enquiry type, and message, validated using Yup. On submission, it simulates an API call with a 50% chance of success or failure, displaying an alert with the result and resetting the form on success.

This behavior is achieved using Chakra UI components for UI, Formik for form state management, Yup for validation, and custom hooks (`useSubmit`, `useAlertContext`) for submission and alerts.

## Project Structure
- **App.js**: The main React component rendering the `Header`, `LandingSection`, `ProjectsSection`, `ContactMeSection`, `Footer`, and `Alert` components, wrapped in `ChakraProvider` and `AlertProvider`.
- **components/Header.js**: Implements the header with social media and navigation links, including a scroll-based animation.
- **components/LandingSection.js**: Displays the avatar, greeting, and bio in a centered layout.
- **components/ProjectsSection.js**: Renders a grid of project cards using the `Card` component.
- **components/Card.js**: Defines the UI for individual project cards with an image, title, description, and link.
- **components/ContactMeSection.js**: Implements the contact form with Formik, Yup, and Chakra UI, handling validation, submission, and alerts.
- **components/Footer.js**: Displays a simple footer with a name and copyright.
- **components/Alert.js**: Shows success or error alerts based on form submission results.
- **hooks/useSubmit.js**: A custom hook to simulate form submission with a random success or failure response.
- **context/AlertContext.js**: Provides a context for managing and displaying global alerts.
- **index.js**: Entry point for the React application (not modified in this lab).

## Screenshot
![Portfolio Page Landing Section](assets/output1.png)
![Portfolio Page Projects Section](assets/output2.png)
![Portfolio Page Contact Section](assets/output3.png)

## Technologies Used
- **React**: For building the user interface.
- **JSX**: For writing the component's UI structure.
- **Chakra UI**: For styled, accessible UI components.
- **Formik**: For managing form state and submission.
- **Yup**: For form validation schema.
- **React Hooks**: Including `useState`, `useEffect`, and `useRef` for state, side effects, and DOM manipulation.
- **Create React App**: For the development environment.

## Learning Objectives
This project demonstrates:
- Building a professional single-page application with multiple sections using React.
- Using Chakra UI for responsive, styled components.
- Managing form state and validation with Formik and Yup.
- Implementing a custom hook (`useSubmit`) for simulated API calls.
- Using React Context (`AlertContext`) for global state management.
- Creating a scroll-based animation with `useRef` and `useEffect`.
- Handling navigation with smooth scrolling to page sections.