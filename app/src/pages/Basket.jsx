import '../css/basket.css'
import React, {useEffect, useState} from 'react';
import { useSelector, useDispatch} from "react-redux";
import BasketItem from "../components/BasketItem.jsx";
import {basketTotal, clearBasket, getBasket} from "../services/basketService.js";
import {NavLink} from "react-router-dom";
import {clearCount} from "../redux/basketSlice.js";

const Basket = () => {

  document.title = 'Basket';
  const language = useSelector((state) => state.language.language);
  const theme = useSelector((state) => state.theme.theme);
  const [basket, setBasket] = useState([]);
  const [total, setTotal] = useState(0)
  const dispatch = useDispatch();

  const handleClearBasket = async () => {
    await clearBasket();
    dispatch(clearCount());
    fetchBasket();
  }
  const fetchBasket = async () => {
    try {
      const result = await getBasket();
      setBasket(result.basket);
      setTotal(result.total);
    } catch (error) {
      console.error("Failed to load basket", error);
    }
  };

  useEffect(() => {
   fetchBasket();
  }, []);


  useEffect(() => {
    setTotal(basketTotal())

  }, [basket]);

  return (
    <div className={`shops content ${theme}`}>
      <h1 className={`basket_title ${theme}`}>{language === 'EN' ? 'Basket:' : 'Кошик:'}</h1>
     <div >
       <div className={'basketList'}>
         {
           basket.map(product => (
           <BasketItem key={product._id} product={product}  fetchBasket={fetchBasket} />
         ))}
       </div>
       <div className={'basket_footer'}>
         <div className={`basket_footer-item ${theme}`}>
           <NavLink to="/order" >{language === 'EN' ? 'Proceed to сheckout' : 'Перейти до оформлення'}</NavLink>
         </div>
         <div className={`basket_footer-item ${theme}`} onClick={handleClearBasket}>
           {language === 'EN' ? 'Clear cart' : 'Очистити кошик'}
         </div>
         <div className={`basket_footer-item total ${theme}`}>{language==='EN'? 'Total' : 'Всього:'} {total} {language==='EN'? 'uah' : 'грн'}</div>
       </div>
     </div>
    </div>
  );
};

export default Basket;