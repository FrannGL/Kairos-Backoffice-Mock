import { Box, Grid } from "@mui/material";

const CrearOfertaComercial = () => {
  return (
    <Grid container sx={{ pt: 6 }}>
      <Grid size={8}>
        <Box
          sx={{
            width: "80%",
            backgroundColor: "grey.100",
            color: "primary.dark",
            p: 2,
            borderRadius: 1,
            fontFamily: "'Merriweather', serif",
            fontSize: "1.5rem",
            fontWeight: 700,
          }}
        >
          Titulo
        </Box>
      </Grid>
      <Grid size={4}>asd</Grid>
    </Grid>
  );
};

export default CrearOfertaComercial;
