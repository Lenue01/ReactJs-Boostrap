// App.js
import './App.css';
import { FavoriteAnimals } from './data/data';
import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [filter, setFilter] = useState("all");

  const filteredAnimals =
    filter === "all"
      ? FavoriteAnimals
      : FavoriteAnimals.filter(animal => animal.category === filter);

  return (
    <div className="container mt-4">
      <h1 className="mb-4 text-center">Favorite Animals</h1>

      <div className="mb-4 text-center">
        <select
          className="form-select w-50 mx-auto"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="reptile">Reptiles</option>
          <option value="fish">Fish</option>
          <option value="amphibian">Amphibians</option>
        </select>
      </div>

      <div className="row">
        {filteredAnimals.map(animal => (
          <div key={animal.id} className="col-12 col-md-6 col-lg-4 mb-4">
            <div className="card h-100">
              <img
                src={animal.url}
                alt={animal.animalName}
                className="card-img-top"
              />
              <div className="card-body">
                <h5 className="card-title">{animal.animalName}</h5>
                <p className="card-text">{animal.fact}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;