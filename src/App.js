import logo from './logo.svg';
import './App.css';
import {getData, deleteData, addData, updateData} from './api.js';
import Table from './Table.js';
import { useEffect, useState } from 'react';
import Form from './Form.js';

function App() {
  const[users, setUsers] = useState([]);
  const[showForm, setShowForm] = useState(false);
  const[edit, setEdit] = useState(false);
  const[initialValues, setInitialValues] = useState({
    name: '',
    email: ''
  });
    useEffect(() => {
      data();
    }, [])

    let data = async () => {
      let res = await getData();
      setUsers(res.data);
    }
    let deleteUser = async (id) => {
      try {
        await deleteData(id);
        await data();
      } catch (error) {
        console.error("Error deleting user:", error);
      }
    }

    let addUser = async (formData) => {
      if (!formData || typeof formData !== 'object') {
        console.error('addUser called with invalid formData:', formData);
        return;
      }

      // basic validation
      if (!formData.name || !formData.email) {
        console.error('Missing name or email in formData:', formData);
        return;
      }

      console.log('addUser payload:', formData);

      if(edit){
        try {
          await updateData(initialValues.id, formData);
          await data();
          setShowForm(false);
          setEdit(false);
        } catch (error) {
          console.error('Error updating user:', error.response ? error.response.data : error.toString());
        }
        return;
      }

      try {
        await addData(formData);
        await data();
        setShowForm(false);
      } catch (error) {
        console.error('Error adding user:', error.response ? error.response.data : error.toString());
      }
    }
    let editUser = async (formData) => {
      try {
        setInitialValues({
          id: formData.id,
          name: formData.name,
          email: formData.email
        });
        setEdit(true);
        setShowForm(true);
      } catch (error) {
        console.error("Error preparing edit:", error);
      }
    }
    let openForm = () => {
      setEdit(false);
      setShowForm(true);
      setInitialValues({
        name: '',
        email: ''
      });
    }
    let closeForm = () => {
      setShowForm(false);
    }
    return(
      <div className='container mt-5 w-50'>
        <h2 className='text-primary'>This is Crud operations</h2>
        <button className='btn btn-primary' onClick={openForm}>Add User</button>
        <Table users={users} deleteUser={deleteUser} editUser={editUser} />
        {showForm && <Form closeForm={closeForm} initialValues={initialValues} addUser={addUser} />}
      </div>
    )
}

export default App;
