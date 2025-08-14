// src/components/Videos.jsx
import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner, Alert } from "react-bootstrap";

const Videos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=AIzaSyBtIMAEHfmiy4qhngv6iysP6ghLs3_bVZk&channelId=UCmclfAGc_D9UeELJjRD-jXA&part=snippet,id&order=date&maxResults=6`
        );
        const data = await response.json();

        if (data.error) {
          setError(data.error.message);
        } else {
          setVideos(data.items || []);
        }
      } catch (err) {
        setError("Failed to fetch videos. Check console for details.");
        console.error(err);
      }
      setLoading(false);
    };

    fetchVideos();
  }, []);

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Latest Videos</h2>

      {loading && (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        {videos.map(
          (video) =>
            video.id.videoId && (
              <Col key={video.id.videoId} md={4} className="mb-4">
                <Card>
                  <iframe
                    width="100%"
                    height="215"
                    src={`https://www.youtube.com/embed/${video.id.videoId}`}
                    title={video.snippet.title}
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                  <Card.Body>
                    <Card.Title>{video.snippet.title}</Card.Title>
                  </Card.Body>
                </Card>
              </Col>
            )
        )}
      </Row>
    </Container>
  );
};

export default Videos;
