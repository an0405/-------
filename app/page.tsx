import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    'use client';
import {useState} from 'react';
import Button from '@mui/material/Button';
import {Card, CardActions, CardHeader, CardContent} from '@mui/material';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

export default function Home() {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(count+1);
    alert(count);
  }
  return (
  <Container>
    <Card>
      <CardHeader title="A Counter" />
      <CardContent>
        <Typography variant="body1">{count}</Typography>
      </CardContent>
      <CardActions>
        <Button variant="contained" onClick={handleClick}>Click Me</Button>
      </CardActions>
    </Card>
  </Container>)
}
  );
}
