import { useState } from "react";
import Button from "./components/Button/Button";
import Card from "./components/Card/Card";
import Modal from "./components/Modal/Modal";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main>
      <Card
        title="Reusable UI Components"
        footer={<Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>}
      >
        <p>This card uses props and children to stay reusable.</p>
      </Card>

      <Modal
        isOpen={isModalOpen}
        title="Example Modal"
        onClose={() => setIsModalOpen(false)}
      >
        <p>This modal is controlled by props from App.</p>
      </Modal>
    </main>
  );
}
