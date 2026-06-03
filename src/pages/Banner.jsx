import { Container } from "react-bootstrap";
import Carousel from 'react-bootstrap/Carousel';

function Banner(){
    return(
<Container className="mb-4 mt-4">
  <Carousel>
      <Carousel.Item>
        <img className="d-block w-100"   
           src="https://i.pinimg.com/1200x/d6/4d/a9/d64da93620ec67e6d351db84bae37d7d.jpg"
           height="500px"
           style ={{
            objectFit:"cover",
            borderRadius:"20PX"
           }}
           />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100"  
          src="https://i.pinimg.com/1200x/ae/19/f7/ae19f77b1c218a3ce887f685e92b250c.jpg"
          height="500px"
           style ={{
            objectFit:"cover",
            borderRadius:"20PX"
           }}
          />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100" 
           src="https://i.pinimg.com/736x/15/18/e4/1518e45044e086789dfff324b3c8b703.jpg"
           height="500px"
           style ={{
            objectFit:"cover",
            borderRadius:"20PX"
           }}
           />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </Container>
  );
}

export default Banner;
      