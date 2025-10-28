import React from 'react';
import NavBar from './NavBar';

const movie = "Kantara";
const rating = 5;
const link = "www.ramesh.pemma.com"
export default function BasicInfo() {
  return (
    <div>
    {/* <h1> { movie } is a movie with rating { rating }</h1>
    <p> i watched it 2 times </p>
    <p> i really liked it </p>
    <p> we sat in this order [1, 3, 5, 7]</p>
    <h3> hello you people, i suggest you to watch it </h3>

    <h3> {Math.random() * 2} times </h3> 
    <a href={link}> And  dont forget to add your comments here </a>
    <h1> Thank You</h1> */}
    <NavBar />
    </div>
  )
}
