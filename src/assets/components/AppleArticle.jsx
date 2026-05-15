import Chill from "../images/1a.png";
import MusicaUno from "../images/1b.png";
import { Card, Row, Col } from "react-bootstrap";

const AppleArticle = () => {
  return (
    <div className="container-fluid">
      <Row className="flex-nowrap flex-lg-wrap overflow-x-auto overflow-lg-hidden g-3 pb-3 custom-row">
        <Col
          xs="auto"
          lg={6}
          className="flex-shrink-0 flex-lg-shrink-1"
          style={{ width: "85%", maxWidth: "22rem" }}
        >
          <Card className="border-0 shadow-none bg-transparent h-100">
            <Card.Body className="px-0">
              <Card.Text
                className="p-0 m-0 text-secondary"
                style={{ fontSize: "0.75rem" }}
              >
                NUOVA STAZIONE RADIO
              </Card.Text>
              <Card.Text className="fw-bold fs-5 text-light">
                Rilassati al resto pensiamo noi. Ascolta Apple Music Chill
              </Card.Text>
            </Card.Body>
            <Card.Img src={Chill} alt="Chill" className="rounded-3 w-100" />
          </Card>
        </Col>

        {/* Card 2 */}
        <Col
          xs="auto"
          lg={6}
          className="flex-shrink-0 flex-lg-shrink-1"
          style={{ width: "85%", maxWidth: "22rem" }}
        >
          <Card className="border-0 shadow-none bg-transparent h-100">
            <Card.Body className="px-0">
              <Card.Text
                className="p-0 m-0 text-secondary"
                style={{ fontSize: "0.75rem" }}
              >
                NUOVA STAZIONE RADIO
              </Card.Text>
              <Card.Text className="fw-bold fs-5 text-light">
                Ecco la nuova casa della musica latina
              </Card.Text>
            </Card.Body>
            <Card.Img
              src={MusicaUno}
              alt="Musica Uno"
              className="rounded-3 w-100"
            />
          </Card>
        </Col>
      </Row>

      <style>{`
        @media (max-width: 991px) {
          .custom-row {
            scrollbar-width: none;
            -ms-overflow-style: none;
            padding-right: 20px; /* Spazio extra alla fine dello scroll */
          }
          .custom-row::-webkit-scrollbar {
            display: none;
          }
        }
        @media (min-width: 992px) {
          .flex-lg-shrink-1 {
            width: 50% !important;   
            max-width: none !important;
            flex-basis: 50%;
          }
        }
      `}</style>
    </div>
  );
};

export default AppleArticle;
