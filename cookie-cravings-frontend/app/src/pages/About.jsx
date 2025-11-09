import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const About = () => {
  return (
    <section className="py-5 bg-light">
      <Container>
        {/* Heading */}
        <Row className="justify-content-center text-center mb-5">
          <Col md={10} lg={8}>
            <h2 className="display-5 fw-bold text-warning mb-3">
              About Cookie Cravings 🍪
            </h2>
            <p className="lead text-muted">
              Sweetness, love, and handcrafted perfection — that’s our recipe.
            </p>
          </Col>
        </Row>

        {/* Main content card */}
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <Card className="shadow-lg border-0 rounded-4 p-4">
              <Card.Body>
                <Card.Text className="fs-5 text-secondary">
                  Welcome to <strong>Cookie Cravings</strong> — your cozy corner
                  of happiness where every bite tells a story. We started with
                  one simple dream:{" "}
                  <em>
                    to make the world a sweeter place, one cookie at a time.
                  </em>
                </Card.Text>

                <Card.Text className="fs-5 text-secondary">
                  Each of our cookies is handcrafted with care using premium
                  ingredients — rich butter, pure vanilla, and the finest
                  chocolate chips. We bake small batches daily to ensure that
                  every cookie you enjoy is oven-fresh, soft, and filled with
                  love.
                </Card.Text>

                <Card.Text className="fs-5 text-secondary">
                  Whether you crave the classic{" "}
                  <strong>Chocolate Chip</strong>, the chewy{" "}
                  <strong>Oatmeal Raisin</strong>, or our signature{" "}
                  <strong>Nutella Swirl</strong>, we’ve got a flavor to match
                  every mood and moment.
                </Card.Text>

                <Card.Text className="fs-5 text-secondary">
                  Baking isn’t just our business — it’s our way of spreading
                  joy.{" "}
                  <em>
                    So go on, take a bite and share the happiness with Cookie
                    Cravings!
                  </em>
                </Card.Text>

                <div className="text-center mt-4">
                  <Button variant="warning" size="lg" className="text-white">
                    Explore Our Cookies 🍪
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;