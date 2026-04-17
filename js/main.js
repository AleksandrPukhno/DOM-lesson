"use strict";

// створити обєкт з іжою

const foods = [
  {
    name: "Apple",
    price: 10,
    quantity: 5,
  },

  {
    name: "Banana",
    price: 6,
    quantity: 10,
  },

  {
    name: "Mango",
    price: 20,
    quantity: 8,
  },
];

// 1. Створити div і додати його до main

const div = document.createElement("div");
div.classList.add("foods__list");

const mainBlock = document.querySelector("main");
mainBlock.appendChild(div);

// // 2. Створити ul і додати його до div
// const foodList = document.createElement("ul");
// foodList.classList.add("foods_list");

// div.appendChild(foodList);

// 3. Ствотити li і додаті його до ul
// foods.forEach(item => {
//   const foodItem = document.createElement('li');
//   foodItem.classList.add('foods_item');
//   foodList.append(foodItem);

//   foodItem.innerHTML = `
//           <b>Name: ${item.name}</b>
//           <b>Price: ${item.price}</b>
//           <b>Quantity: ${item.quantity}</b>
//           <b>Total: ${item.quantity * item.price}</b>
//   `;
// });

// cтворити карточки

// foods.forEach((item) => {
//   const card = document.createElement("div");
//   card.classList.add("foods__card");

//   card.innerHTML = `
//       <h2>${item.name}</h2>
//       <p>Price: ${item.price}</p>
//       <p>Quantity: ${item.quantity}</p>
//       <p>Total: ${item.quantity * item.price}</p>

//       <button>Buy</button>
//   `;

//   div.append(card);
// });

function render() {
  div.innerHTML = ""; // очищаємо

  foods.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("foods__card");

    card.innerHTML = `
      <h2>${item.name}</h2>
      <p>Price: ${item.price}</p>
      <p>Quantity: ${item.quantity}</p>
      <p>Total: ${item.quantity * item.price}</p>

      <button>Buy</button>
    `;

    div.append(card);
  });

  //  ПЛЮС-КАРТОЧКА
  const addCard = document.createElement("div");
  addCard.classList.add("foods__card", "add_card");
  addCard.innerHTML = `<h2>+</h2>`;

  addCard.addEventListener("click", () => {
    const name = prompt("Name:");
    const price = Number(prompt("Price:"));
    const quantity = Number(prompt("Quantity:"));

    if (name && !isNaN(price) && !isNaN(quantity)) {
      foods.push({ name, price, quantity });
      render();
    }
  });

  div.append(addCard);
}

render();
