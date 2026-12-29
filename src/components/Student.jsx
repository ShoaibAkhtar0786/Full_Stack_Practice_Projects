import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

const API = 'http://localhost:8080/student';
const paperStyle = { padding: '50px 20px', width: 600, margin: '20px auto' };

export default function Student() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [students, setStudents] = useState([]);
  const [show, setShow] = useState(false);

  const loadStudents = () => {
    fetch(`${API}/GetAll`)
      .then((res) => res.json())
      .then((result) => setStudents(result))
      .catch((error) => console.error('Could not load students:', error));
  };

  const handleClick = (e) => {
    e.preventDefault();
    const student = { name, address };

    fetch(`${API}/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Server returned ${res.status}`);
        setName('');
        setAddress('');
        loadStudents();
      })
      .catch((error) => console.error('Could not add student:', error));
  };

  const handleShow = () => {
    if (!show) loadStudents();
    setShow(!show);
  };

  return (
    <Container>
      <Paper elevation={3} sx={paperStyle}>
        <h1 style={{ color: 'blue' }}>
          <u>Add Students</u>
        </h1>

        <Box
          component="form"
          sx={{ '& > :not(style)': { m: 1, width: '50ch' } }}
          noValidate
          autoComplete="off"
        >
          <TextField
            id="student-name"
            label="Student Name"
            variant="outlined"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            id="student-address"
            label="Student Address"
            variant="outlined"
            fullWidth
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <Button type="submit" variant="contained" color="secondary" onClick={handleClick}>
            Submit
          </Button>
        </Box>
      </Paper>

      <Button variant="contained" onClick={handleShow}>
        {show ? 'Hide Students' : 'Show Students'}
      </Button>

      {show && (
        <>
          <h1>Students</h1>
          <Paper elevation={3} sx={paperStyle}>
            {students.map((student) => (
              <Paper elevation={6} sx={{ margin: '10px', padding: '15px', textAlign: 'left' }} key={student.id}>
                Id: {student.id}<br />
                Name: {student.name}<br />
                Address: {student.address}
              </Paper>
            ))}
          </Paper>
        </>
      )}
    </Container>
  );
}