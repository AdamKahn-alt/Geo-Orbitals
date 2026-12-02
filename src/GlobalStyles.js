import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`


  html {
    font-size: 16px;
    scroll-behavior: smooth;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Typography Resets */
  h1, h2, h3, h4, h5, h6 {
    font-weight: 600;
    line-height: 1.2;
  }

  p {
    line-height: 1.6;
  }

  /* List Resets */
  ul, ol {
    list-style-type: none;
  }

  li {
    list-style: none;
  }

  /* Link Resets */
  a {
    text-decoration: none;

    &:hover {
      opacity: 0.8;
    }

  }

  /* Input Resets */
  input, textarea, select {
    font-family: inherit;
  }

  /* Image Resets */
  img {
    max-width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export default GlobalStyles;
