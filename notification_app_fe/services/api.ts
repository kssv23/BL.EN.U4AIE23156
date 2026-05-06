export const fetchNotifications = async (
  page = 1,
  limit = 5,
  type = ""
) => {
  const allNotifications = [
    {
      ID: "1",
      Message: "Placement @ clg Tomorrow",
      Type: "Placement",
      Timestamp: "2026-05-07",
    },
    {
      ID: "2",
      Message: "Midsem marks published",
      Type: "Result",
      Timestamp: "2026-04-05",
    },
    {
      ID: "3",
      Message: "Deep Learning Workshop Event",
      Type: "Event",
      Timestamp: "2026-03-24",
    },
    {
      ID: "4",
      Message: "Register for Hackathon",
      Type: "Event",
      Timestamp: "2026-05-03",
    },
    {
      ID: "5",
      Message: "Internship Opportunity",
      Type: "Placement",
      Timestamp: "2026-05-12",
    },
  ];

  let filtered = allNotifications;

  if (type) {
    filtered = allNotifications.filter(
      (n) => n.Type === type
    );
  }

  return {
    notifications: filtered.slice(0, limit),
  };
};