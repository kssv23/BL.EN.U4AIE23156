"use client";

import {
  Card,
  CardContent,
  Typography,
  Chip,
} from "@mui/material";

interface Props {
  notification: any;
  viewed: boolean;
  onClick: () => void;
}

export default function NotificationCard({
  notification,
  viewed,
  onClick,
}: Props) {
  const getColor = (type: string) => {
    switch (type) {
      case "Placement":
        return "Success";
      case "Result":
        return "Warning";
      default:
        return "Primary";
    }
  };

  return (
    <Card
      onClick={onClick}
      sx={{
        marginBottom: 2,
        cursor: "pointer",
        borderLeft: viewed
          ? "5px solid pink"
          : "5px solid blue",
      }}
    >
      <CardContent>
        <Typography variant="h3">
          {notification.Message}
        </Typography>

        <Chip
          label={notification.Type}
          color={getColor(notification.Type) as any}
          sx={{ marginTop: 1 }}
        />

        <Typography variant="body2" sx={{ marginTop: 1 }}>
          {notification.Timestamp}
        </Typography>

        {!viewed && (
          <Typography color="error" sx={{ marginTop: 1 }}>
            NEW
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}