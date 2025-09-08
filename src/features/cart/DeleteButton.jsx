import { useDispatch } from "react-redux";
import { deleteItem } from "./cartSlice";
import Button from "../../ui/Button";

function DeleteButton({ pizzaId }) {
  const dispatch = useDispatch();

  const handleDeleteFromCart = (id) => {
    dispatch(deleteItem(id));
  };

  return (
    <Button
      type="small"
      onClick={() => {
        handleDeleteFromCart(pizzaId);
      }}
    >
      Delete
    </Button>
  );
}

export default DeleteButton;
