import { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";

const CrearOfertaComercial = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/ofertacomercial/buscar")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setTimeout(() => {
          setLoading(false);
        }, 2000);
      })
      .catch(() => {
        setTimeout(() => {
          setLoading(false);
        }, 2000);
      });
  }, []);

  if (loading)
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100%"
      >
        <CircularProgress />
      </Box>
    );

  return (
    <Box p={2}>
      <Typography variant="h6">Crear Oferta Comercial</Typography>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </Box>
  );
};

export default CrearOfertaComercial;
