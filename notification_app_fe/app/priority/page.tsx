"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  CircularProgress,
} from "@mui/material";

import Navbar from "../../components/Navbar";
import NotificationCard from "../../components/NotificationCard";
import { fetchNotifications } from "../../services/api";

export default function PriorityPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const calculatePriority = (type: string) => {
    switch (type) {
      case "Placement":
        return 3;
      case "Result":
        return 2;
      default:
        return 1;
    }
  };

  const loadNotifications = async () => {
    try {
      setLoading(true);

      const data = await fetchNotifications(1, 50);

      const sorted = data.notifications.sort(
        (a: any, b: any) =>
          calculatePriority(b.Type) -
          calculatePriority(a.Type)
      );

      setNotifications(sorted.slice(0, 10));
    } catch (error) {
      alert("Error - priority notifications");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <Container sx={{ marginTop: 3 }}>
        <Typography variant="h3" gutterBottom>
          Priority Inbox
        </Typography>

        {loading ? (
          <CircularProgress />
        ) : (
          notifications.map((n) => (
            <NotificationCard
              key={n.ID}
              notification={n}
              viewed={false}
              onClick={() => {}}
            />
          ))
        )}
      </Container>
    </>
  );
}