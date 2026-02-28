import { Box, Button, useColorModeValue } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";
import CreatePage from "./Pages/CreatePage";
import HomePage from "./Pages/HomePage";
import Navbar from "./Components/Navbar";

function App() {
  return (
    <Box minH={"100vh"} bg={useColorModeValue("cream.100", "gray.900")}>
      <Navbar />
      <Routes>
        {/* initial page we get when we start the application  */}
        <Route path="/" element={<HomePage />} />

        <Route path="/create" element={<CreatePage />} />
      </Routes>
    </Box>
  );
}

export default App;
