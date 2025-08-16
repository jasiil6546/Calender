import React from "react";
import Head from "./components/Head";
import Foot from "./components/Foot";
import Body from "./components/Body";
import { HeaderProvider } from "./context/HeaderContext";
import {FooterProvider} from "./context/FooterContext";

function App() {
  return (
   <>
       <HeaderProvider>
       <FooterProvider>
       <Head/>
         <Body/>
         <Foot/>
       </FooterProvider>
      </HeaderProvider>
   </>
     
      
     
    
  );
}

export default App;
