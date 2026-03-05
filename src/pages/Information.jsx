import React from 'react'
import { useState } from 'react'

const Information = () => {

    // variabili di stato per la ricera e la risposta della query
    const [query, setQuery] = useState('')

    const [info, setInfo] = useState('')

    // funzione per la ricerca
    async function handleClick(e) {
        e.preventDefault()
        try {
            const response = await fetch(`https://api.calorieninjas.com/v1/nutrition?query=${query}`,
                {
                    headers: { 'X-Api-Key': import.meta.env.VITE_CALORIE_API_KEY }
                }
            )
            const data = await response.json();
            setInfo(data);
        } catch (error) {
            console.error('Errore nella chiamata API')
        }
    }

    // funzione per la somma delle kcal
    function sumTotal(n) {
        let sum = 0;
        for (let i = 0; i < n.length; i++) {
            sum += n[i]
        }
        return sum
    }

    return (
        <>
            <div className="container mt-5">
                <h2>Find out how many calories and macronutrients are in a food, dish, or meal.</h2>
                <div className="row">
                    <div className="col-lg-6">
                        <input type="text" className='input-calories' placeholder='Search...' value={query} onChange={(e) => setQuery(e.target.value)} />
                        <button className='button-calories ms-3' onClick={handleClick}><i class="fa-solid fa-magnifying-glass"></i></button>
                    </div>
                </div>


                {info.items && info.items.length > 0 ? (
                    <>
                        <div className="row">
                            {info.items.map((i, index) => (
                                <div key={index} className='col-lg-4 col-md-6 mb-3 '>
                                    <div className='card-custom'>
                                        <ul className='list-unstyled'>
                                            <li className="list-group-item"><b>Food Name: </b>{i.name.toUpperCase()} </li>
                                            <li className="list-group-item">Calories: {i.calories} 🔥</li>
                                            <li className="list-group-item">Serving Size: {i.serving_size_g} g</li>
                                            <li className="list-group-item">Total Fat: {i.fat_total_g} g</li>
                                            <li className="list-group-item">Saturated Fat: {i.fat_saturated_g} g</li>
                                            <li className="list-group-item">Protein: {i.protein_g} g</li>
                                            <li className="list-group-item">Carbohydrates: {i.carbohydrates_total_g} g</li>
                                            <li className="list-group-item">Sugar: {i.sugar_g} g</li>
                                            <li><details>
                                                <summary>Micronutrients</summary>
                                                <li className="list-group-item">Fiber: {i.fiber_g} g</li>
                                                <li className="list-group-item">Sodium: {i.sodium_mg} mg</li>
                                                <li className="list-group-item">Potassium: {i.potassium_mg} mg</li>
                                                <li className="list-group-item">Cholesterol: {i.cholesterol_mg} mg</li>
                                            </details>
                                            </li>

                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <h4>Infromazioni nutrizionali totali del pasto</h4>
                        <div className='container-meal mb-5'>

                            <div className='total card-info d-flex align-items-center'><i className="fa-solid fa-circle-dot me-2 text-body-secondary"></i><h3> Total kcal:{" "}  {sumTotal(info.items.map((item) => item.calories))} </h3></div>

                            <div className='carbs card-info d-flex align-items-center'><i className="fa-solid fa-circle-dot me-2 text-primary"></i><h3> Total carbs:{" "} {sumTotal(info.items.map((item) => item.carbohydrates_total_g))} </h3></div>

                            <div className='protein card-info d-flex align-items-center'> <i className="fa-solid fa-circle-dot me-2 text-success"></i><h3> Total Protein:{" "} {sumTotal(info.items.map((item) => item.protein_g))} </h3></div>

                            <div className='fats card-info d-flex align-items-center'><i className="fa-solid fa-circle-dot me-2 text-warning"></i><h3> Total Fats:{" "} {sumTotal(info.items.map((item) => item.fat_total_g))} </h3></div>

                        </div>
                    </>
                ) : (
                    <div>Cerca qualcosa</div>
                )}
            </div>
        </>
    );
}

export default Information
