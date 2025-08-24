import { useEffect, useState } from "react";
import styled from "styled-components";
import FoodItems from './components/FoodItems';
export const BASE_URL = "http://localhost:9000";
function App() {

  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const [filterfood, setFilterfood] = useState([]);
  const [searchValue, setSearchValue] = useState("");

  const [selectBtn, setSelectBtn] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(BASE_URL);
        const json = await response.json();
        setData(json);
        setFilterfood(json);
        setLoading(false);
      } catch (error) {
        setError("Unable to fetching data.");
        setLoading(false);
      }
    };
    fetchData();
  }, []);


 const searchFilter = (e) => {
    setSearchValue(e.target.value);
    const value = e.target.value.toLowerCase();
    const filteredFood = data.filter((food) => food.name.toLowerCase().includes(value));
    setFilterfood(filteredFood);
  };


const btnFilter = (type) => {
    if (type === "all") {
      setFilterfood(data);
    } else {
      const filteredFood = data.filter((food) => food.type.toLowerCase() === type);
      setFilterfood(filteredFood);
    }
    setSelectBtn(type);
  };



 const buttons = [
  {name:"All",
    type:"all"
  },
  {name:"Breakfast",
    type:"breakfast"
  },
  {name:"Lunch",
    type:"lunch"
  },
  {name:"Dinner",
    type:"dinner"
  }
 ];


  if(error){ return <div>{error}</div>}
  if(loading){return <div>loading......</div>}








  return (
    <>
      <MainContainer>

        <Top>
          <div className='top'>
            <h2>Foody Zone</h2>
            <input value={searchValue} onChange={searchFilter} type="text" placeholder='Search...' />
          </div>
        </Top>
        <FilterSection>
          <div className='bottom'>
            {buttons.map((button, index) => (
              <Button key={index} onClick={() => btnFilter(button.type)}>{button.name}</Button>
            ))}

          </div>
        </FilterSection>
        <FoodItems data={filterfood}/>
      </MainContainer>
    </>
  )
}

export default App

const MainContainer = styled.div`

  background-image: url('/image.png');
  background-size: cover;
  background-position: center;
  

  
`;

const Top = styled.div`
  height: 100px;
  background-color: #3b3b3b;
  
  align-items: center;
  padding: 1rem 3rem;

  .top{
    
    display: flex;
    justify-content: space-between;
    h2{
      color: white;
    }
    input{
      background-color: transparent;
      border:2px solid red;
      border-radius:1rem;
      height: 40px;
      color: white; 

  &::placeholder {
    color: white;
    opacity: 1; 
  }
    } 
  }

  @media (max-width: 768px) {
    height: 120px;
    padding: 0.5rem 1rem;
    .top {
      flex-direction: column;
      align-items: center;
     
      h2 {
        font-size: 24px;
        margin-bottom: 10px;
      }
      input {
        padding: 10px;
      }
    }
  }



  
  `
const FilterSection = styled.div`
background-color: #3b3b3b;
padding-bottom: 4rem;
height: 40px;
  .bottom{
    display: flex;
    justify-content: center;
    align-items: center;
    gap:14px;

  }
`


export const Button = styled.button`
  background-color: red;
  color: white;
  font-size: large;
  padding:4px 8px;
  border: none;
  border-radius: 0.4rem;
  cursor: pointer;
&:hover{
  background-color: #e00404;
  border: white 1px solid;
}  

`
