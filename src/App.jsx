import React, { useState, useEffect } from "react";

/*
  INSTRUCTION:
  - import fetchCourses, fetchCategories, fetchDifficulties, fetchPrices functions from the utils/api.js file
*/

import { fetchCategories, fetchCourses, fetchDifficulties, fetchPrices } from "./utils/api";

function App() {
  /*
  INSTRUCTIONS:
  - use useState to store the data for the courses, categories, difficulties, and prices
  - use useState to store the data for the category, difficulty, price, search, and sort
  */


  // useState for the data from the backend
  const [ courses, setCourses ] = useState([])
  const [ categories, setCategories ] = useState([])
  const [ difficulties, setDifficulties ] = useState([])
  const [ prices, setPrices ] = useState([])


  // useState for the temporary stuff (filters, search)
  const [ category, setCategory ] = useState("All Categories")
  const [ difficulty, setDifficulty ] = useState("All Difficulties")
  const [ price, setPrice ] = useState("All Prices")
  const [ search, setSearch ] = useState("")
  const [ sort, setSort ] = useState("No Sorting")


  /*
  INSTRUCTIONS:
  - use useEffect to fetch the data for the courses using the fetchCourses function
  - use useEffect to fetch the data for the categories using the fetchCategories function
  - use useEffect to fetch the data for the difficulties using the fetchDifficulties function
  - use useEffect to fetch the data for the prices using the fetchPrices function
  */

  useEffect(() => {
    fetchCourses( category, difficulty, price).then((data) => {
      setCourses(data);
    });
  }, [category, difficulty, price]);

  useEffect(() => {
    fetchCategories().then((data) => setCategories(data));
  }, []);


  useEffect(() => {
    fetchDifficulties().then((data) => setDifficulties(data));
  }, []);


  useEffect(() => {
    fetchPrices().then((data) => setPrices(data));
  }, []);


  console.log(category)


  return (
    <div className="app">
      <h1>Top 20 Programming Courses</h1>
      {/*
      INSTRUCTIONS:
      - Add a search input for searching by title
      - Add a selector for filtering by category
      - Add a selector for filtering by difficulty
      - Add a selector for filtering by price
      - Add a selector for sorting
      */}


      {/* filters */}
      <div className="filters-flex" >

              {/* search function */}
              <input
                className="filters input"
                placeholder="Search by title..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                }}
                
              >
              </input>
              {/* dropdown filter selectors */}

              {/* selector */}
              <select
                value={category}
                className="filters select"
                onChange={(event) => {
                  setCategory(event.target.value);
                }}
              >
                <option>All Categories</option>
                  {categories.map((category) => (
                      <option key={category} value={category}>
                          {category}
                      </option>
                  ))}
              </select>

              {/* selector */}
              <select
                value={difficulty}
                className="filters select"
                onChange={(event) => {
                  setDifficulty(event.target.value);
                }}
              >
                <option>All Difficulties</option>
                  {difficulties.map((difficulty) => (
                      <option key={difficulty} value={difficulty}>
                          {difficulty}
                      </option>
                  ))}
              </select>

              {/* selector */}
              <select
                value={price}
                className="filters select"
                onChange={(event) => {
                  setPrice(event.target.value);
                }}
              >
                <option>All Prices</option>
                  {prices.map((price) => (
                      <option key={price} value={price}>
                          {price}
                      </option>
                  ))}
              </select>

              {/* selector */}
              <select
                value={sort}
                className="filters select"
                onChange={(event) => {
                  setSort(event.target.value);
                }}
              >
                <option>No Sorting</option>
              </select>
      </div>



      {/*
      INSTRUCTIONS:
      - Display the courses in the following card format:
        - 3 columns in a row for desktop
        - 2 columns in a row for tablet
        - 1 column in a row for mobile
      - For each course, display the following information in the card:
        - Course category
        - Course title
        - Course difficulty
        - Course price
      - If no courses are found, display a message saying "No courses found"
      */}

      {/* grid */}
      <div className="card-container" >
         {courses.length !== 0 ? (
                courses.map((course) => (
                  //card
                    <div key={course._id} >
                      <div className="card" >
                          <p className="card-category" >{course.category}</p>
                          <p className="card-title" ><b>{course.title}</b></p>
                          <div className="flexdiv">
                            <p className="card-difficulty" >Difficulty: {course.difficulty}</p>
                            <p className="card-price" >Price: {course.price}</p>
                          </div>
                      </div>
                    </div>
                ))
            ) : (
                <p>No courses found.</p>
            )}
      </div>

    </div>
  );
}

export default App;
