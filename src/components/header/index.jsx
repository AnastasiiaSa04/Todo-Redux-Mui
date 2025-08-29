import { Container, Typography, Box } from "@mui/material";

function Header() {
  return (
    <Container>
      <Typography variant="h1" sx={{ mb: 0 }}>
        Sreda
      </Typography>
      <Box display="flex" flexDirection="column">
        <Typography variant="h2" sx={{ lineHeight: 1 }}>
          3 Janvarya
        </Typography>
      </Box>
    </Container>
  );
}

export default Header;