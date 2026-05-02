import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Select,
  MenuItem,
  Button,
  Grid,
  Chip,
  Box
} from "@mui/material";

function App() {
  const [data, setData] = useState([]);
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const LIMIT = 5;

  const fetchData = async () => {
    try {
      let url = `http://localhost:5001/notifications?page=${page}&limit=${LIMIT}`;

      if (type) {
        url += `&notification_type=${type}`;
      }

      const res = await axios.get(url);

      setData(res.data.data);
      setTotal(res.data.total);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [type, page]);

  const getColor = (type) => {
    if (type === "Placement") return "success";
    if (type === "Result") return "primary";
    if (type === "Event") return "warning";
    return "default";
  };

  return (
    <Container maxWidth="md" style={{ marginTop: "40px" }}>
      
      {/* HEADER */}
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Notifications Dashboard
      </Typography>

      <Typography variant="body2" color="textSecondary" gutterBottom>
        View and filter notifications based on priority and recency
      </Typography>

      {/* FILTER */}
      <Box sx={{ marginTop: 2, marginBottom: 3 }}>
        <Select
          value={type}
          onChange={(e) => {
            setPage(1);
            setType(e.target.value);
          }}
          displayEmpty
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
        </Select>
      </Box>

      {/* COUNT */}
      <Typography variant="body2" color="textSecondary" gutterBottom>
        Total: {total} notifications
      </Typography>

      {/* CARDS */}
      <Grid container spacing={2}>
        {data.map((n) => (
          <Grid item xs={12} key={n.ID}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>

                {/* TYPE TAG */}
                <Chip
                  label={n.Type}
                  color={getColor(n.Type)}
                  size="small"
                  sx={{ marginBottom: 1 }}
                />

                {/* MESSAGE */}
                <Typography variant="h6">
                  {n.Message}
                </Typography>

                {/* TIME */}
                <Typography variant="caption" color="textSecondary">
                  {new Date(n.Timestamp).toLocaleString()}
                </Typography>

              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* PAGINATION */}
      <Box
        sx={{
          marginTop: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 2
        }}
      >
        <Button
          variant="contained"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Prev
        </Button>

        <Typography>Page {page}</Typography>

        <Button
          variant="contained"
          onClick={() => setPage(page + 1)}
          disabled={page * LIMIT >= total}
        >
          Next
        </Button>
      </Box>
    </Container>
  );
}

export default App;