import React from 'react';

const Ingredients = () => {
  const ingredients = [
    'Lorem, ipsum dolor.',
    'Dolor sit amet.',
    'Consectetur adipiscing.',
    'Elit sed do.',
    'Eiusmod tempor.',
    'Incididunt ut labore.',
    'Et dolore magna.',
    'Aliqua ut enim.',
    'Ad minim veniam.',
    'Quis nostrud.',
    'Exercitation ullamco.',
    'Laboris nisi ut.',
    'Aliquip ex ea.',
    'Commodo consequat.',
    'Duis aute irure.',
    'Dolor in reprehenderit.',
    'In voluptate velit.',
    'Esse cillum dolore.'
  ];

  // Split into chunks of 6
  const chunked = [];
  for (let i = 0; i < ingredients.length; i += 6) {
    chunked.push(ingredients.slice(i, i + 6));
  }

  // Determine column count
  const colCount = ingredients.length <= 12 ? 2 : 3;

  return (
    <section className="my-10 px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">

        {/* Left: Ingredients List */}
        <div className="md:col-span-9 bg-white shadow-xl p-6 rounded-2xl w-full h-full">
          <h3 className="text-xl font-semibold mb-4">Ingredients</h3>
          <div
            className={`grid grid-cols-2 sm:grid-cols-${colCount} gap-x-8 gap-y-4`}
          >
            {chunked.map((group, i) => (
              <ul key={i}>
                {group.map((item, j) => (
                  <li key={j} className="text-gray-600  text-base text-[16px] sm:text-[17px] py-1">
                     {item}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Right: Nutritional Info */}
        <div className="md:col-span-3 w-full max-w-sm mx-auto bg-gray-50 shadow-xl rounded-xl p-6 h-full">
          <h3 className="text-xl font-semibold mb-4">Nutritional Info</h3>
          <ul className="space-y-2.5 text-gray-600 text-[16px] sm:text-[17px]">
            <li>Calories: 320</li>
            <li>Protein: 25g</li>
            <li>Fat: 15g</li>
            <li>Fiber: 5g</li>
            <li>Sugars: 2g</li>
            <li> Carbohydrates: 20g</li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Ingredients;
