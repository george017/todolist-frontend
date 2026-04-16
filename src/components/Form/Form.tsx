import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.scss'

type FormTaskAndGoalProps = {
  onAdd?: () => void;
};

function FormTaskAndGoal({ onAdd }: FormTaskAndGoalProps) {
  
  // Se cambia React.SubmitEvent por React.FormEvent
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAdd) {
      onAdd();
    }
  };

  return (
    <div className='space form-margin'>
      <Form onSubmit={handleSubmit}>
        
        {/* Campo Name */}
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control type="text" />
        </Form.Group>

        {/* Campo Description */}
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} />
        </Form.Group>

        {/* Campo Due Date */}
        <Form.Group className="mb-3">
          <Form.Label>Due Date</Form.Label>
          <Form.Control type="date" />
        </Form.Group>

        {/* Botón de Submit */}
        <Button type="submit" variant="info">
          Add Goal
        </Button>
      </Form>
    </div>
  );
}

export default FormTaskAndGoal;