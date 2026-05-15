import { useState, useEffect } from "react";
import { Card } from "react-bootstrap";

const AppleGridTwelve = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMusic = async () => {
    try {
      const response = await fetch(
        "https://striveschool-api.herokuapp.com/api/deezer/search?q=thecure",
      );
      if (response.ok) {
        const result = await response.json();
        setItems(result.data.slice(0, 12));
      } else {
        console.error("Errore nel recupero dati");
      }
    } catch (error) {
      console.error("Errore di rete:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMusic();
  }, []);

  if (loading) {
    return (
      <div className="text-light p-5 text-center">Caricamento musica...</div>
    );
  }

  return (
    <div className="container-fluid px-3 mt-4">
      <h3 className="text-light mb-3 fw-bold">I più ascoltati</h3>
      <div className="custom-scroll-grid pb-3">
        {items.map((item) => (
          <div key={item.id} className="grid-item">
            <Card className="border-0 shadow-none bg-transparent h-100">
              <Card.Img
                src={item.album.cover_medium}
                alt={item.title}
                className="rounded-3 w-100 mb-2 shadow-sm"
              />
              <Card.Body className="p-0">
                <Card.Text
                  className="p-0 m-0 text-secondary text-truncate"
                  style={{ fontSize: "0.7rem" }}
                >
                  {item.artist.name}
                </Card.Text>
                <Card.Text
                  className="fw-bold text-light text-truncate"
                  style={{ fontSize: "0.85rem", lineHeight: "1.2" }}
                >
                  {item.title}
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 991px) {
          .custom-scroll-grid {
            display: grid;
            grid-template-rows: repeat(2, auto);
            grid-auto-flow: column;
            grid-auto-columns: 33.33%; 
            overflow-x: auto;
            gap: 1rem;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .custom-scroll-grid::-webkit-scrollbar {
            display: none;
          }
        }

        @media (min-width: 992px) {
          .custom-scroll-grid {
            display: grid;
            grid-template-columns: repeat(6, 1fr); 
            gap: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default AppleGridTwelve;
