import React from "react";
import { Card, Row, Col, Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
function Products({ products }) {
    return(
        <>

        <Container className="mt-20">
            <h1>DIOR</h1>

            <Row>

                {products.map((products) => (
                    <Col
                    lg={4}
                    md={6}
                    sm={12}
                    className="mb-10"
                    key={products.id}
                    >

                        <Card className="h-100">
                            <Card.Img
                            src={products.image}
                            alt={products.name}
                            height="400px"
                            style ={{
                                objectFit:"cover",
                                borderRadius:"20PX"
                            }}
                            />
                            <Card.Body>
                                <Card.Title>{products.name}</Card.Title>
                                <Card.Text>{products.description}</Card.Text>
                                <h5>${products.price}</h5>

                                <Link to={`/viewmore/${products.id}`}>
                                    <Button>View Product</Button>
                                </Link>

                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

        </Container>
        </>
    )}

export default Products;