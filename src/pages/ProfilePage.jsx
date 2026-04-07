import React, { useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';

const ProfilePage = () => {
  const { user, orders, fetchOrders, deleteOrder } = useContext(AppContext);

  // Подгружаем заказы конкретного пользователя при загрузке страницы
  useEffect(() => {
    if (user) {
      fetchOrders();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // Если пользователь не вошел в систему
  if (!user) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Доступ ограничен</h2>
        <p>Пожалуйста, войдите в свой аккаунт, чтобы просмотреть историю заказов.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '30px', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ borderBottom: '2px solid #eee', marginBottom: '20px', paddingBottom: '10px' }}>
        <h1>Личный кабинет</h1>
        <p>Добро пожаловать, <strong>{user.username}</strong>!</p>
        <span style={{ fontSize: '12px', color: '#888' }}>ID пользователя: {user.id}</span>
      </header>

      <section>
        <h3>История ваших заказов (Связь 1:N)</h3>
        
        {orders.length === 0 ? (
          <div style={{ padding: '20px', background: '#fff', borderRadius: '8px', textAlign: 'center' }}>
            <p>У вас пока нет оформленных заказов.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {orders.map((order) => (
              <div 
                key={order.id} 
                className="order-item" 
                style={{ 
                  background: 'white', 
                  padding: '20px', 
                  borderRadius: '10px', 
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h4 style={{ margin: '0 0 5px 0' }}>Заказ №{order.id}</h4>
                  <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Дата: {order.date}</p>
                  <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', color: '#2f3542' }}>
                    Итого: {order.total} KZT
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  {/* Кнопка удаления — это операция DELETE в CRUD */}
                  <button 
                    onClick={() => {
                      if(window.confirm('Вы уверены, что хотите отменить этот заказ?')) {
                        deleteOrder(order.id);
                      }
                    }}
                    style={{ 
                      backgroundColor: '#ff4757', 
                      fontSize: '12px',
                      padding: '8px 15px' 
                    }}
                  >
                    Отменить (Delete)
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer style={{ marginTop: '40px', padding: '20px', backgroundColor: '#e9ecef', borderRadius: '8px' }}>
        <h5>Техническая информация для задания:</h5>
        <ul style={{ fontSize: '13px' }}>
          <li><strong>CRUD:</strong> Эта страница реализует <b>Read</b> (список заказов) и <b>Delete</b> (удаление заказа).</li>
          <li><strong>Отношение:</strong> Здесь отображается связь <b>1:N</b> (Один пользователь {user.id} имеет {orders.length} заказов).</li>
        </ul>
      </footer>
    </div>
  );
};

export default ProfilePage;