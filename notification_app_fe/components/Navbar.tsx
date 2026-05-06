"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h7" sx={{ flexGrow: 1 }}>
          Campus Notifications
        </Typography>

        <Button color="inherit" href="/">
          All Notifications
        </Button>

        <Button color="inherit" href="/priority">
          Priority Inbox
        </Button>
      </Toolbar>
    </AppBar>
  );
}