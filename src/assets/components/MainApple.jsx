import { Container, Row } from "react-bootstrap";
import AppleArticle from "./AppleArticle";
import EpisodiRadio from "./EpisodiRadio";
import EsploraApple from "./ListaEsplora";
import AppleGridTwelve from "./NuoveUscite";

const MainApple = () => {
  return (
    <div className="bg-black p-3 ">
      <h1 className="text-white fw-bold px-2">Novità</h1>
      <AppleArticle />
      <EpisodiRadio />
      <h4 className="text-white px-3 py-1">Nuove uscite</h4>
      <AppleGridTwelve />
      <h4 className="text-white p-2 pt-5">Altro da essplorare</h4>
      <Container fluid className="px-2">
        <Row className="row-cols-1 row-cols-lg-3 g-3">
          <EsploraApple categoria="Esplora per genere" />
          <EsploraApple categoria="Decenni" />
          <EsploraApple categoria="Attività e stati d'animo" />
          <EsploraApple categoria="Worldwide" />
          <EsploraApple categoria="Classifiche" />
          <EsploraApple categoria="Audio spaziale" />
          <EsploraApple categoria="Video musicali" />
          <EsploraApple categoria="Nuovi artisti" />
          <EsploraApple categoria="Hit del passato" />
        </Row>
      </Container>
    </div>
  );
};

export default MainApple;
