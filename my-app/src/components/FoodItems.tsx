import styled from 'styled-components';
import { BASE_URL, Button } from '../App';

const FoodItems = ({ data }) => {
    return (
        <Foody>
            {data?.map((food) => (
                <div key={food.name} className='food-item'>
                    <div className='img'>
                        <img src={`${BASE_URL}${food.image}`} alt="" />
                    </div>
                    <div className="infos">
                        <div className="info">
                            <h3>{food.name}</h3>
                            <p>{food.text}</p>
                        </div>
                        <Button>${food.price.toFixed(2)}</Button>
                    </div>
                </div>
            
        ))};
        </Foody>
    );
};

export default FoodItems;

const Foody = styled.div`
display: flex;
flex-wrap: wrap;
gap: 5rem;
display: flex;
align-items: center;
justify-content: center;
padding:5rem 8rem;


.food-item{
padding: 1rem;
background-color: rgba(223, 223, 223, 0.153); 
border-radius: 1rem;
height: 12rem;
display: flex;
align-items: center;
justify-content: center;
backdrop-filter: blur(10px); 
box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
.infos{
    display: flex;
    flex-direction: column;
    align-items: end;
    padding-right:2rem;
    gap: 3rem;
    p{
        font-size: 0.8rem;
        width: 8rem;
    }
}
}





`;

