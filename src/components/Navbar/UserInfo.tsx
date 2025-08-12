import { ChevronRight, GridViewOutlined } from "@mui/icons-material";

import { IconButton, Stack, Typography, useTheme } from "@mui/material";

type UserInfoProps = {
  nombre: string;
  code: string;
  onInicio: () => void;
  onSalir: () => void;
};

const UserInfo = ({ nombre, code, onInicio, onSalir }: UserInfoProps) => {
  const theme = useTheme();

  const iconButtonStyle = {
    width: 40,
    height: 40,
    borderRadius: "50%",
    flexDirection: "column" as const,
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    backgroundColor: "#f5f5f5",
    color: theme.palette.primary.main,
    padding: 3.5,
    "&:hover": {
      backgroundColor: "#e0e0e0",
    },
  };

  return (
    <Stack direction="row" alignItems="center" spacing={3}>
      <Typography sx={{ fontSize: 24, fontWeight: 300 }} color="GrayText">
        {nombre} - {code}
      </Typography>

      <Stack direction="row" spacing={1.5} sx={{ pt: 2 }}>
        <Stack alignItems="center" spacing={0.5}>
          <IconButton onClick={onInicio} sx={iconButtonStyle}>
            <GridViewOutlined fontSize="large" />
          </IconButton>
          <Typography
            variant="caption"
            sx={{ color: theme.palette.primary.main, fontWeight: 500 }}
          >
            Inicio
          </Typography>
        </Stack>

        <Stack alignItems="center" spacing={0.5}>
          <IconButton onClick={onSalir} sx={iconButtonStyle}>
            <ChevronRight fontSize="large" />
          </IconButton>
          <Typography
            variant="caption"
            sx={{ color: theme.palette.primary.main, fontWeight: 500 }}
          >
            Salir
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default UserInfo;
