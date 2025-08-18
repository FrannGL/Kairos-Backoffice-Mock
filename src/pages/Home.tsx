import { useState } from "react";

import { Box, Divider, Tab, Tabs } from "@mui/material";
import CrearOfertaComercial from "../features/NuevaOfertaComercial/components/NuevaOfertaComercial";
import RepositorioOfertasCreadas from "../features/RepositorioDeOfertas/RepositorioDeOfertas";

const Home = () => {
  const [tabIndex, setTabIndex] = useState(0);

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  return (
    <Box sx={{ px: 4 }}>
      <Tabs
        value={tabIndex}
        onChange={handleChange}
        aria-label="home tabs"
        sx={{
          "& .MuiTabs-indicator": {
            backgroundColor: "primary.dark",
          },
        }}
      >
        <Tab
          label="Crear Oferta Comercial"
          sx={{
            color: "rgba(0, 0, 0, 0.6)",
            textTransform: "capitalize",
            fontSize: "1rem",
            "&.Mui-selected": {
              color: "primary.dark",
            },
          }}
        />
        <Tab
          label="Repositorio de Ofertas Creadas"
          sx={{
            color: "rgba(0, 0, 0, 0.6)",
            textTransform: "capitalize",
            fontSize: "1rem",
            "&.Mui-selected": {
              color: "primary.dark",
            },
          }}
        />
      </Tabs>

      <Divider />

      {tabIndex === 0 && <CrearOfertaComercial />}
      {tabIndex === 1 && <RepositorioOfertasCreadas />}
    </Box>
  );
};

export default Home;
