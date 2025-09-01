import { useState, useEffect } from "react";
import Menu from './components/Menu';
import NewsGrid from './components/NewsGrid';

function App() {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState(1);
  const [category, setCategory] = useState("general");

  useEffect(() => {
    const apiKey = import.meta.env.VITE_NEWS_API_KEY;
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;

    console.log("Fetching:", url);
    fetch(url)
      .then(response => response.json())
      .then(data => {
        console.log(data);
        setItems(data.articles || []);
      })
      .catch(error => console.error("Error fetching news:", error));
  }, [category]);

  return (
    <div className="App">
      <h1 className="title">See the Latest News</h1>
      <Menu active={active} setActive={setActive} setCategory={setCategory} />
      <NewsGrid items={items} />
    </div>
  );
}

export default App;
