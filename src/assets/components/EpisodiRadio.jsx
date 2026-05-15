import a from "../images/2a.png";
import b from "../images/2b.png";
import c from "../images/2c.png";
import d from "../images/2d.png";
import e from "../images/2e.png";
import { Card, Row, Col } from "react-bootstrap";

const EpisodiRadio = () => {
  const items = [
    { id: 1, title: "Prologo con Abuelo", img: a },
    { id: 2, title: "The Wanderer", img: b },
    { id: 3, title: "Michael Bublè", img: c },
    { id: 4, title: "Stephan Moccio", img: d },
    { id: 5, title: "Chart Spotlight", img: e },
  ];

  return (
    <div className="container-fluid p-3">
      <h3 className="text-white py-3">Nuovi episodi radio</h3>
      <Row className="flex-nowrap flex-lg-wrap overflow-x-auto overflow-lg-hidden g-3 pb-3 custom-row">
        {items.map((item) => (
          <Col
            key={item.id}
            xs="auto"
            className="flex-shrink-0 flex-lg-shrink-1 custom-col"
          >
            <Card className="border-0 shadow-none bg-transparent h-100">
              <Card.Img
                src={item.img}
                alt="Chill"
                className="rounded-3 w-100 mb-2"
              />
              <Card.Body className="p-0">
                <Card.Text className="text-light">{item.title}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <style>{`
        /* MOBILE: 3 card precise (100% / 3) */
        @media (max-width: 991px) {
          .custom-col {
            width: 33.33% !important; 
          }
          .custom-row {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .custom-row::-webkit-scrollbar {
            display: none;
          }
        }

        @media (min-width: 992px) {
          .custom-col {
            width: 20% !important; 
            flex: 0 0 20%;
          }
        }
      `}</style>
    </div>
  );
};

export default EpisodiRadio;
