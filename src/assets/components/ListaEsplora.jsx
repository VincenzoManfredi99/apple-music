import { Col } from "react-bootstrap";

const EsploraApple = (props) => {
  return (
    <Col>
      <div className="bg-dark p-3 rounded-3 d-flex justify-content-between align-items-center ">
        <h5 className="text-danger p-0 m-0">{props.categoria}</h5>
        <i class="bi bi-caret-right-fill text-danger fs-5"></i>
      </div>
    </Col>
  );
};

export default EsploraApple;
