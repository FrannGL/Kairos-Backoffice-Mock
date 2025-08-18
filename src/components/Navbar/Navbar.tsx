import { AppBar, Box, Stack, Toolbar, Typography } from "@mui/material";
import UserInfo from "./UserInfo";

const Navbar = () => {
  return (
    <AppBar
      position="static"
      sx={{
        background: "transparent",
        boxShadow: "none",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Box
            component="img"
            src="/assets/logo.webp"
            alt="Logo"
            sx={{ width: 110, height: "auto", objectFit: "contain" }}
          />
          <Typography
            variant="h1"
            noWrap
            color="primary.dark"
            fontWeight={500}
            fontSize="1.3rem"
            sx={{ pt: 0.5 }}
          >
            Taller de Ofertas Comerciales
          </Typography>
        </Stack>

        <UserInfo
          nombre="Usuario"
          code="XA51813"
          onInicio={() => alert("Ir a inicio")}
          onSalir={() => alert("Cerrar sesión")}
        />
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
