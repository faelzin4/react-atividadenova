import "bootstrap/dist/css/bootstrap.min.css";

import {
  Navbar,
  Nav,
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
} from "react-bootstrap";

import "./App.css";

function App() {
  return (
    <div>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand>Cyber Security</Navbar.Brand>

          <Navbar.Toggle />

          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link href="#inicio">Início</Nav.Link>
              <Nav.Link href="#hackers">Hackers</Nav.Link>
              <Nav.Link href="#areas">Áreas</Nav.Link>
              <Nav.Link href="#ferramentas">Ferramentas</Nav.Link>
              <Nav.Link href="#contato">Contato</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <section className="inicio" id="inicio">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1>Cyber Security</h1>

              <p>
                Site desenvolvido Para fins educacionais.
                by: Rafael
              </p>

              <Button variant="success">Saiba Mais</Button>
            </Col>

            <Col md={6}>
              <img
                className="img-topo"
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop"
                alt="segurança"
              />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section" id="hackers">
        <Container>
          <h2 className="titulo">Tipos de Hackers</h2>

          <Row>
            <Col md={4}>
              <Card className="card-box">
                <Card.Body>
                  <Card.Title>White Hat</Card.Title>

                  <Card.Text>
                    Hackers éticos que trabalham ajudando empresas a
                    encontrarem falhas de segurança.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="card-box">
                <Card.Body>
                  <Card.Title>Black Hat</Card.Title>

                  <Card.Text>
                    Criminosos digitais que invadem sistemas para roubo
                    de informações.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="card-box">
                <Card.Body>
                  <Card.Title>Gray Hat</Card.Title>

                  <Card.Text>
                    Pessoas que encontram falhas sem autorização, mas
                    normalmente sem intenções criminosas.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section-dark" id="areas">
        <Container>
          <h2 className="titulo">Áreas da Cybersegurança</h2>

          <Row>
            <Col md={3}>
              <Card className="card-dark">
                <Card.Body>
                  <Card.Title>Pentest</Card.Title>

                  <Card.Text>
                    Testes de invasão para encontrar vulnerabilidades.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="card-dark">
                <Card.Body>
                  <Card.Title>Forense</Card.Title>

                  <Card.Text>
                    Investigação de ataques digitais e análise de dados.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="card-dark">
                <Card.Body>
                  <Card.Title>Cloud</Card.Title>

                  <Card.Text>
                    Proteção de serviços e sistemas em nuvem.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3}>
              <Card className="card-dark">
                <Card.Body>
                  <Card.Title>Web Security</Card.Title>

                  <Card.Text>
                    Segurança de sites e aplicações web.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section" id="ferramentas">
        <Container>
          <h2 className="titulo">Ferramentas</h2>

          <Row>
            <Col md={4}>
              <Card className="card-box">
                <Card.Body>
                  <Card.Title>Wireshark</Card.Title>

                  <Card.Text>
                    Ferramenta usada para analisar pacotes de rede.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="card-box">
                <Card.Body>
                  <Card.Title>Nmap</Card.Title>

                  <Card.Text>
                    Utilizado para escaneamento de portas e redes.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="card-box">
                <Card.Body>
                  <Card.Title>Burp Suite</Card.Title>

                  <Card.Text>
                    Ferramenta bastante usada em testes de segurança web.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

     

      <footer className="footer">
        <p>Projeto React RAFAEL 303 - Cyber Security</p>
      </footer>
    </div>
  );
}

export default App;