import React from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import Cart from "./Cart";
function ProductDetails({ products, cart, setCart }) {
    const { id } = useParams()
    const navigate = useNavigate()

    const singleProduct = products.find((product) => product.id === Number(id));


    const addToCart = () => {
        const existingProduct = cart.find(
            (item) => item.id === singleProduct.id
        )
        if (existingProduct) {
            const updateCart = cart.map((item) =>
                item.id === singleProduct.id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            )
            setCart(updateCart)
        } else {
            setCart([
                ...cart, {
                    ...singleProduct,
                    quantity: 1
                }
            ])
        }
        navigate('/cart')
    }


    return (

        <Container className="mt-5">

            <Card className="shadow p-4 border-0">
                <Row>
                    <Col md={5}>
                        <Card.Img
                            src={singleProduct.image}
                            style={{
                                height: "400px",
                                objectFit: "cover",
                            }}
                        />
                    </Col>
                    <Col md={7}>
                        <Card.Body>
                            <Card.Title>{singleProduct.name}</Card.Title>
                            <Card.Text>{singleProduct.description}</Card.Text>
                            <Card.Text className="h4">${singleProduct.price.toFixed(2)}</Card.Text>
                            <Button
                                variant="dark"

                                onClick={addToCart}

                            >
                                Add to Cart
                            </Button>
                        </Card.Body>
                    </Col>
                </Row>
            </Card>
        </Container>
    )
}

export default ProductDetails
