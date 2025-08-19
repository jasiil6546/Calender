import React from "react";
import Head from "./components/Head";
import Foot from "./components/Foot";
import Body from "./components/Body";
import { HeaderProvider } from "./context/HeaderContext";
import {FooterProvider} from "./context/FooterContext";
import { Box } from '@mui/material';
function App() {
  return (
    <HeaderProvider>
      <FooterProvider>
         <Head />
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          width: 1485,
          minHeight: '100vh',
          backgroundColor: '#ffffffff'
        }}>
        
          <Box component="main" sx={{ 
            flexGrow: 1, 
            p:0,
            marginBottom: '64px' // To prevent footer overlap
          }}>
            
            <Body />
          </Box>
          <Foot />
        </Box>
      </FooterProvider>
    </HeaderProvider>
  );
}

export default App;
