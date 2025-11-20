import { useState } from "react";
import Button from "./component/Button";
import Counter from "./component/counter";
import Container from "./Container";
import Heading from "./component/Heading";

function App() {
  const [counter, setCounter] = useState(0);

  const handleIncrese = () => {
    setCounter((prev) => prev + 1);
  };
  const handleDecrease = () => {
    if (counter <= 0) return;
    setCounter((prev) => prev - 1);
  };

  return (
    <Container>
      <Heading />
      <Counter counter={counter} />
      <Button handleIncrese={handleIncrese} handleDecrease={handleDecrease} />
    </Container>
  );
}

export default App;
