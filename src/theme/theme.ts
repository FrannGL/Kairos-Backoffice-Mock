import { createTheme } from "@mui/material/styles";

const PRIMARY_BLUE = "#0d47a1";
const PRIMARY_DARK = "#082c54";

const BACKGROUND_GREY = "#F5F5F5";

const theme = createTheme({
  palette: {
    primary: {
      main: PRIMARY_BLUE,
      dark: PRIMARY_DARK,
      contrastText: "#fff",
    },
    background: {
      default: "#fff",
      paper: BACKGROUND_GREY,
    },
    grey: {
      100: BACKGROUND_GREY,
      200: "#C0C0C0",
      300: "#A9A9A9",
    },
  },
  typography: {
    fontFamily: `"Roboto", "Merriweather", "Arial", sans-serif`,
  },
});

export default theme;
