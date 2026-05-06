"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Select,
  MenuItem,
  Pagination,
  CircularProgress,
} from "@mui/material";

import Navbar from "../components/Navbar";
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../services/api";

export default function HomePage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);

  const viewedNotifications =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("viewed") || "[]")
      : [];

  useEffect(() => {
    loadNotifications();
  }, [page, type]);

  const loadNotifications = async () => {
    try {
      setLoading(true);

      const data = await fetchNotifications(page, 10, type);

      setNotifications(data.notifications || []);
    } catch (error) {
      alert("Error fetching notifications");
    } finally {
      setLoading(false);
    }
  };

  const markAsViewed = (id: string) => {
    let viewed = JSON.parse(
      localStorage.getItem("viewed") || "[]"
    );

    if (!viewed.includes(id)) {
      viewed.push(id);

      localStorage.setItem(
        "viewed",
        JSON.stringify(viewed)
      );
    }
  };

  return (
    <>
      <Navbar />

      <Container sx={{ marginTop: 4 }}>
        <Typography variant="h4" gutterBottom>
          All Notifications
        </Typography>

        <Select
          value={type}
          onChange={(e) => setType(e.target.value)}
          displayEmpty
          sx={{ marginBottom: 2, minWidth: 250 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
        </Select>

        {loading ? (
          <CircularProgress />
        ) : (
          notifications.map((n) => (
            <NotificationCard
              key={n.ID}
              notification={n}
              viewed={viewedNotifications.includes(n.ID)}
              onClick={() => markAsViewed(n.ID)}
            />
          ))
        )}

        <Pagination
          count={10}
          page={page}
          onChange={(e, value) => setPage(value)}
          sx={{ marginTop: 2 }}
        />
      </Container>
    </>
  );
}