import { useState } from "react";

import { Tabs, Tab, useTheme, Box } from "@mui/material";
import CrearOfertaComercial from "../features/NuevaOfertaComercial/NuevaOfertaComercial";
import RepositorioOfertasCreadas from "../features/RepositorioDeOfertas/RepositorioDeOfertas";

const Home = () => {
  const [tabIndex, setTabIndex] = useState(0);

  const theme = useTheme();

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
            backgroundColor: theme.palette.primary.main,
          },
        }}
      >
        <Tab
          label="Crear Oferta Comercial"
          sx={{
            color: "rgba(0, 0, 0, 0.6)",
            "&.Mui-selected": {
              color: theme.palette.primary.main,
            },
          }}
        />
        <Tab
          label="Repositorio de Ofertas Creadas"
          sx={{
            color: "rgba(0, 0, 0, 0.6)",
            "&.Mui-selected": {
              color: theme.palette.primary.main,
            },
          }}
        />
      </Tabs>

      {tabIndex === 0 && <CrearOfertaComercial />}
      {tabIndex === 1 && <RepositorioOfertasCreadas />}
    </Box>
  );
};

export default Home;
