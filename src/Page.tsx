"use server-entry";

import './page.css';
import './client';
import { Counter } from './Counter';
import { action, name } from './actions';
import { join } from './macros/join' with { type: 'macro' };

const fruits = join('banana', 'tomato', 'apple');
const veggies = join('carrot', 'asparagus');

const fruitsAndVeggies = join(fruits, veggies);

console.log(fruits, veggies, fruitsAndVeggies);

export async function Page() {
  return (
    <html lang="en">
      <head>
        <title>Parcel React Server App</title>
      </head>
      <body>
        <h1>Parcel React Server App</h1>
          <p>Fruits: {fruits}</p>
          <p>Veggies: {veggies}</p>
          <p>Fruits and Veggies: {fruitsAndVeggies}</p>
      </body>
    </html>
  );
}
