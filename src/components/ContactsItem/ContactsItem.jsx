import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contactSlice";

import style from "./ContactsItem.module.css";

function ContactsItem({ contact, setIsEditing }) {
  const dispatch = useDispatch();
  return (
    <li key={contact.id} className={style.item}>
      <h3 className={style.item__name}>{contact.name}</h3>
      <p className={style.item__number}>{contact.number}</p>
      <div className={style.item__buttons}>
        <button
          type="button"
          onClick={() => dispatch(setIsEditing(contact))}
          className={style.item__edit}
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => dispatch(deleteContact(contact.id))}
          className={style.item__delete}
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ContactsItem;
