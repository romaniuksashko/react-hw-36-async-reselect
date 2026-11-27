import { useSelector } from "react-redux";

import {
  selectError,
  selectFilteredContacts,
  selectIsLoading,
} from "../../redux/selectors";
import ContactsItem from "../ContactsItem/ContactsItem";

import style from "./ContactsList.module.css";

function ContactsList({ setIsEditing }) {
  const contacts = useSelector(selectFilteredContacts);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  return (
    <>
      <p className={style.count}>Contacts count: {contacts.length}</p>
      {isLoading && <p className={style.loading}>Loading...</p>}
      {error && <p className={style.error}>{error}</p>}
      {!isLoading && (
        <ul className={style.list}>
          {contacts.map((contact) => (
            <ContactsItem
              key={contact.id}
              contact={contact}
              setIsEditing={setIsEditing}
            />
          ))}
        </ul>
      )}
    </>
  );
}

export default ContactsList;
