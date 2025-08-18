import { CopyAll } from "@mui/icons-material";
import { Button, Grid, Paper, Typography } from "@mui/material";
import CustomForm from "./CustomForm";

const CrearOfertaComercial = () => {
  return (
    <Grid container sx={{ pt: 6 }}>
      <Grid size={8}>
        <Paper
          sx={{
            width: "90%",
            bgcolor: "grey.100",
            p: 2,
            borderRadius: 3,
          }}
          elevation={0}
        >
          <Typography
            color="primary.dark"
            fontFamily="'Merriweather', serif"
            fontSize="1.5rem"
            fontWeight={800}
            variant="h2"
          >
            Información de la Oferta Comercial
          </Typography>

          <CustomForm />
        </Paper>
      </Grid>

      <Grid size={4}>
        <Paper
          sx={{
            bgcolor: "grey.100",
            p: 1,
            borderRadius: 3,
          }}
          elevation={0}
        >
          <Button
            color="primary"
            startIcon={<CopyAll />}
            sx={{
              fontWeight: 800,
              fontSize: "1rem",
              textTransform: "none",
              backgroundColor: "transparent",
              "&:hover": {
                backgroundColor: "transparent",
                textDecoration: "underline",
              },
              textDecoration: "none",
            }}
            onClick={() => {
              console.log("Copiar datos");
            }}
          >
            Copiar datos de oferta existente
          </Button>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default CrearOfertaComercial;
