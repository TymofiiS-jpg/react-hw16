import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

function DialogWindow() {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Мое React приложение</Typography>
        </Toolbar>
      </AppBar>

      <Container style={{ marginTop: "20px" }}>
        <Typography variant="h4" gutterBottom>
          Добро пожаловать!
        </Typography>

        <Button variant="contained" color="primary" onClick={handleClickOpen}>
          Открыть диалог
        </Button>
      </Container>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Диалоговое окно</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Это пример диалогового окна с использованием Material UI.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Закрыть</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
export default DialogWindow;
