import React from 'react'

const Homepage = () => {
    return (
        <>
            <div className="container">
                <div className="row mt-5">

                    {/* sezione calorie */}
                    <div className='text-center mb-4'>
                        <h1>Free Nutrition Facts Recipe </h1>
                        <h2>Get nutrition and recipe data for 100,000+ foods and beverages</h2>
                    </div>
                    <div className="col-lg-6 mt-5">
                        <img className='img-home' src="../src/assets/img_home.jpg" alt="home-img" />
                    </div>
                    <div id='margin' className="col-lg-6 text-center bg-body-tertiary rounded p-7">
                        <h2>Input any text</h2>
                        <p>No need to format anything - our state of the art natural language processing algorithms can read any text and extract the right nutrition information.</p>
                    </div>

                    {/* sezione ricette */}
                    <div className="col-lg-6 mt-5 mb-5">
                        <img className='img-home' src="../src/assets/recipe_home.jpeg" alt="home-img" />
                    </div>

                    <div id='margin' className="col-lg-6 text-center bg-body-tertiary rounded p-7">
                        <h2>Search over 200,000 recipes</h2>
                        <p>
                            From snacks to desserts, appetizers to entrees, find recipes from all corners of the world.</p>
                    </div>
                </div>

                {/* sezione perche scegliere noi */}
                <div className="row text-center mt-5 mb-5 bg-success-subtle rounded p-7 gx-5">
                    <h2>Why choose us?</h2>
                    <div className="col-lg-6">
                        <i class="fa-solid fa-chart-pie"></i>
                        <h3> Custom Portions </h3>
                        <p>Have specific portion sizes in mind? No Problem! Our algorithms automatically adjusts nutrition results to any portion size you specify.</p></div>
                    <div className="col-lg-6">
                        <i class="fa-solid fa-globe"></i>
                        <h3> Global Nutrition Data </h3>
                        <p> Our nutrition database contains foods and beverages from all regions of the world!</p>
                    </div>
                    <div className="col-lg-6">
                        <i class="fa-solid fa-utensils"></i>
                        <h3>Branded items</h3>
                        <p>Our database contains not only food ingredients but also complete dishes and items from your favorite restaurant chain or food brand!</p> </div>
                    <div className="col-lg-6">
                        <i class="fa-solid fa-spinner"></i>
                        <h3>Consantly Updating</h3>
                        <p> We're constantly adding new items to our database and improving our algorithms so you'll always have the best information.</p> </div>
                </div>
            </div>
        </>
    )
}

export default Homepage
