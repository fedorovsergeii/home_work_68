import React, {useEffect, useState} from 'react';
import {useSelector} from "react-redux";

const Order = () => {

  document.title = 'Order';
  const user = useSelector((state) => state.user);
  const language = useSelector((state) => state.language.language);
  const [orderData, setOrderData] = useState({
    username: user.username || '',
    email: '',
    amount: '',
    items : {
      item_id:'',
      item_quantity:'',
},
    city:'',
    branch:'',
    comment: ''
});

  const [cities, setCities] = useState([]);
  const [warehouses, setWarehouses] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrderData((prev) => ({...prev, [name]: value}));
  };


  useEffect(() => {
      fetch(`http://localhost:3007/api/address`).then(res => res.json()).then(data => {
        if (data.success) setCities(data.data)
      });

    setOrderData((prev) => ({
      ...prev,
      username: user.username || '',
    }));


  }, []);

  useEffect(() => {
    const cityRef = cities.find(c => c.Description === orderData.city)?.Ref;
    if (!cityRef) return;

    fetch(`http://localhost:3007/api/branch${cityRef}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setWarehouses(data.data);
      });
  }, [orderData.city]);



  return (
    <div>
      <h1>{language==='EN' ? 'Placing an order' : 'Оформлення замовлення'}</h1>

      <div>
        <form>
          <label>{language==='EN' ? 'Username:' : 'Ім\'я користувача:'}</label>
          <input name='username' type='text' value={orderData.username} onChange={handleChange} />

          <label>{language==='EN' ? 'Email:' : 'Електрона пошта:'}</label>
          <input name='email' type='text' value={orderData.email} onChange={handleChange} />

          <label>{language==='EN' ? 'Order amount:' : 'Сума замовлення:'}</label>
          <input name='amount' type='text'  value={orderData.amount} onChange={handleChange} />

          <label>{language==='EN' ? 'City:' : 'Місто:'}</label>
          <select name="city" value={orderData.city} onChange={handleChange}>
            <option value="">{language === 'EN' ? 'Select a city' : 'Оберіть місто'}</option>
            {cities.map(city => (
              <option key={city.Ref} value={city.Description}>{city.Description}</option>
            ))}
          </select>

          <label>{language==='EN' ? 'Branch:' : 'Відділення:'}</label>
          <select name="branch" value={orderData.branch} onChange={handleChange}>
            <option value="">{language === 'EN' ? 'Select a branch' : 'Оберіть відділення'}</option>
            {warehouses.map(branch => (
              <option key={branch.Ref} value={branch.Description}>{branch.Description}</option>
            ))}
          </select>

          <label>{language==='EN' ? 'Comment:' : 'Коментар:'}</label>
          <textarea name='comment' rows='3' value={orderData.comment} onChange={handleChange} />

          <button type="submit">{language==='EN' ? 'Confirm the order' : 'Підтвердити замовлення'}</button>

        </form>
      </div>
    </div>
  );
};

export default Order;