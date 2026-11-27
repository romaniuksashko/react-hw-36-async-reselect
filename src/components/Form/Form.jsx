import { addContact, editContact } from "../../redux/contactSlice"
import { useState, useEffect } from "react"
import { useDispatch } from "react-redux"

import style from "./Form.module.css"

function Form({setIsForm, isEditing, setIsEditing}) {
  const [name, setName] = useState("")
  const [number, setNumber] = useState("")

  useEffect(() => {
    if (isEditing) {
      setName(isEditing.name)
      setNumber(isEditing.number)
    }
  }, [isEditing])

  const dispatch = useDispatch()

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!number.trim() || !name.trim()) {
      alert("Please enter name and number. They cannot be empty")
      return
    }

    const contact = {
      name,
      number
    }

    if (isEditing) {
      dispatch(editContact({
        id: isEditing.id, 
        name: name.trim(),
        number: number.trim()
      }))
      
    } else {
      dispatch(addContact(contact))
    }

    

    setName("")
    setNumber("")
    setIsForm(false)
    setIsEditing(null)
  }

  const clickOnBackdrop = (event) => {
    if (event.target === event.currentTarget) {
      setIsForm(false);
      setIsEditing(null)
    }
  }

  return (
    <div className={style.form__backdrop} onClick={clickOnBackdrop}>
      <div className={style.form__background}>
        <h2 className={style.form__title}>
          {isEditing ? "Edit" : "Add"} contact
        </h2>
        <form onSubmit={handleSubmit} className={style.form}>
          <input
            type="text"
            placeholder="Print name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={style.form__input}
          />
          <input
            type="text"
            placeholder="Print number"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
            className={style.form__input}
          />
          <button type="submit" className={style.form__button}>
            {isEditing ? "Edit" : "Add"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form
