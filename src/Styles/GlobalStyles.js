import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
  }

  body{
    font-family: Arial, sans-serif;
    background: #f4a261;   
  }

  /* Links reset */
  a{
    text-decoration: none;
    color: inherit;
  }

  /* Images */
  img{
    max-width:100%;
    height:auto;
    display:block;
  }

  /* ✅ Responsive page wrapper */
  .page-container{
    width: 100%;
    max-width: 1200px;
    margin: 80px auto 80px;  
    padding: 20px;
  }

  /* Tablets */
  @media (max-width: 1024px){
    .page-container{
      padding: 15px;
    }
  }

  /* Mobiles */
  @media (max-width: 768px){
    .page-container{
      padding: 10px;
    }
  }
`;

export default GlobalStyles;