// -------------------- 1. ДАННЫЕ О ПРОДУКТАХ (Mockup Data) --------------------
const productsData = [
    { 
        id: 1, 
        name: "Гидрогель-маска 'Ламинария Лифтинг'", 
        price: 12500, 
        type: "Маска", 
        ingredient: "Ламинария", 
        img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
        rating: 4.8,
        reviews: 142,
        desc: "Премиум маска с экстрактом ламинарии обеспечивает мощный лифтинг-эффект. Интенсивно увлажняет и снимает отечность. Идеальна для вечернего восстановления кожи. Видимые результаты за 20 минут применения.",
        usage: "Очистите лицо мягким очищающим средством. Нанесите маску на сухую кожу толстым слоем, избегая области вокруг глаз. Оставьте на 20-30 минут. Аккуратно снимите маску, промойте водой. Используйте 2-3 раза в неделю для лучших результатов.",
        facts: "Ламинария содержит йод, калий и магний, которые стимулируют выработку коллагена, улучшают циркуляцию крови и придают коже упругость. Натуральные полисахариды создают пленку, удерживающую влагу."
    },
    { 
        id: 2, 
        name: "Интенсивная Сыворотка Спирулина Pro", 
        price: 9500, 
        type: "Сыворотка", 
        ingredient: "Спирулина",
        img: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop",
        rating: 4.9,
        reviews: 268,
        desc: "Концентрированная сыворотка с белками спирулины для борьбы с признаками старения. Повышает упругость, придает коже здоровое сияние. Легкая текстура впитывается за секунды.",
        usage: "После тонера нанесите 2-3 капли на кожу лица и шеи. Мягко похлопывающими движениями распределите до полного впитывания. Используйте утром и вечером. Завершите легким увлажняющим кремом.",
        facts: "Спирулина — уникальный суперфуд, содержащий все аминокислоты, витамины группы B, железо и бета-каротин. Мощный антиоксидант защищает кожу от свободных радикалов."
    },
    { 
        id: 3, 
        name: "Питательный Крем 'Море Дарит'", 
        price: 8000, 
        type: "Крем", 
        ingredient: "Ламинария",
        img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop",
        rating: 4.7,
        reviews: 89,
        desc: "Экстракты ламинарии и фукуса восполняют водный запас кожи, удерживая влагу. Идеальная база под макияж. Матирующий эффект без блеска.",
        usage: "Наносить утром и вечером на чистую, слегка влажную кожу. Небольшое количество размазать легкими массирующими движениями. Можно использовать как базу под макияж.",
        facts: "Комплекс морских водорослей восстанавливает защитный барьер кожи, предотвращает трансэпидермальную потерю влаги. Безопасен для всех типов кожи."
    },
    { 
        id: 4, 
        name: "Балансирующий Тонер Хлорелла", 
        price: 7500, 
        type: "Тонер", 
        ingredient: "Хлорелла",
        img: "https://images.unsplash.com/photo-1620983413235-9cfb2a4ba3b5?w=400&h=400&fit=crop",
        rating: 4.6,
        reviews: 156,
        desc: "Восстанавливает pH-баланс кожи, успокаивает раздражение и подготавливает к нанесению сыворотки. Легкая текстура, не оставляет ощущение липкости.",
        usage: "Нанести на чистую кожу с помощью ватного диска или поместить в ладони и похлопать. Дать высохнуть естественным образом. Не требует смывания. Используйте 2 раза в день.",
        facts: "Хлорелла содержит хлорофилл, витамины группы B, минералы и аминокислоты. Обладает детоксирующим эффектом, идеальна для воспаленной и чувствительной кожи."
    },
    { 
        id: 5, 
        name: "Альгинатные Патчи для Глаз", 
        price: 6000, 
        type: "Маска", 
        ingredient: "Альгинат",
        img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop",
        rating: 4.9,
        reviews: 203,
        desc: "Полисахариды альгинатов быстро уменьшают отечность и разглаживают мелкие морщинки. Моментальный лифтинг-эффект. В упаковке 20 пар.",
        usage: "Очистите кожу. Наложите под глаза на 20-30 минут. Остатки сыворотки вбить кончиками пальцев. Можно использовать перед праздничным выходом.",
        facts: "Альгинат образует гелевую пленку, которая улучшает микроциркуляцию и доставляет полезные вещества в глубокие слои кожи. Видимый результат за 15 минут."
    },
    { 
        id: 6, 
        name: "Нежный Гель для Умывания", 
        price: 5500, 
        type: "Крем", 
        ingredient: "Ламинария",
        img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
        rating: 4.5,
        reviews: 67,
        desc: "Мягко очищает кожу, не нарушая естественный pH-баланс. Идеален для ежедневного использования. Подходит всем типам кожи.",
        usage: "Нанести на мокрую кожу, помассировать круговыми движениями 30 секунд. Смыть теплой водой. Используйте утром и вечером.",
        facts: "Экстракт ламинарии содержит натуральные ПАВ, которые мягко удаляют загрязнения без пересушивания кожи."
    },
    { 
        id: 7, 
        name: "Энергизирующая Маска Спирулина", 
        price: 10500, 
        type: "Маска", 
        ingredient: "Спирулина",
        img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop",
        rating: 4.8,
        reviews: 124,
        desc: "Интенсивная маска с белками спирулины для восстановления сияния кожи. Устраняет следы усталости. Результат видна за 15 минут.",
        usage: "Нанести толстый слой на очищенную кожу, избегая глаз. Оставить на 20 минут. Смыть теплой водой. Использовать 1-2 раза в неделю.",
        facts: "Спирулина обогащает кожу кислородом, активирует естественное восстановление клеток и придает молодое сияние."
    },
    { 
        id: 8, 
        name: "Пилинг-гель с морскими частицами", 
        price: 7200, 
        type: "Крем", 
        ingredient: "Хлорелла",
        img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
        rating: 4.6,
        reviews: 95,
        desc: "Мягкий механический пилинг с частицами водорослей. Отшелушивает мертвые клетки без раздражения. Кожа становится гладкой и светлой.",
        usage: "1-2 раза в неделю нанести на влажную кожу, массировать круговыми движениями 1-2 минуты. Смыть теплой водой. Избегайте области вокруг глаз.",
        facts: "Хлорелла содержит полисахариды, которые мягко удаляют ороговевший слой, не повреждая здоровую кожу."
    },
    { 
        id: 9, 
        name: "Антивозрастной Крем Ночной", 
        price: 11500, 
        type: "Крем", 
        ingredient: "Ламинария",
        img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop",
        rating: 4.9,
        reviews: 178,
        desc: "Премиум ночной крем для интенсивного восстановления. Содержит омолаживающие компоненты. Кожа просыпается отдохнувшей и упругой.",
        usage: "Наносить перед сном на чистую кожу. Особое внимание уделить морщинам. Оставить на ночь. Использовать ежедневно.",
        facts: "Комплекс ламинарии и других водорослей стимулирует синтез коллагена ночью, когда кожа максимально восприимчива к действию активных веществ."
    },
    { 
        id: 10, 
        name: "Эссенция Молодости с Альгинатом", 
        price: 8700, 
        type: "Сыворотка", 
        ingredient: "Альгинат",
        img: "https://images.unsplash.com/photo-1620983413235-9cfb2a4ba3b5?w=400&h=400&fit=crop",
        rating: 4.7,
        reviews: 112,
        desc: "Легкая эссенция с полисахаридами альгинатов. Глубоко проникает в кожу, увлажняет и подтягивает. Делает кожу сияющей.",
        usage: "На влажную кожу нанести небольшое количество, распределить легкими похлопываниями. Использовать утром и вечером перед кремом.",
        facts: "Альгинат образует защитную пленку, которая удерживает влагу и улучшает упругость кожи на видимом уровне."
    },
];

let cart = []; 
let savedContacts = [];

// -------------------- 2. DOM ЭЛЕМЕНТТЕРІ --------------------
const cartCountElement = document.getElementById('cart-count');
const productListElement = document.querySelector('.product-list');
const cartModal = document.getElementById('cart-modal');
const productModal = document.getElementById('product-modal');
const cartBtn = document.getElementById('cart-btn');
const notificationBar = document.getElementById('notification-bar');
const feedbackForm = document.getElementById('feedback-form');
const modalCartItemsElement = document.getElementById('modal-cart-items');
const modalCartTotalElement = document.getElementById('modal-cart-total');
const filterCheckboxes = document.querySelectorAll('.product-filter');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const scrollToTopBtn = document.getElementById('scroll-to-top');

// -------------------- 3. ФУНКЦИИ УВЕДОМЛЕНИЙ (TOAST) --------------------
function showNotification(message, type = 'success', duration = 4000) {
    notificationBar.innerHTML = message;
    notificationBar.className = `notification-bar show ${type}`;
    notificationBar.style.display = 'block';

    setTimeout(() => {
        notificationBar.classList.remove('show');
        setTimeout(() => {
            notificationBar.style.display = 'none';
        }, 500); 
    }, duration);
}


// -------------------- 4. ФУНКЦИИ КОРЗИНЫ --------------------

function calculateTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateCartCount() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalCount;
}

function handleQuantityChange(id, change) {
    const item = cart.find(i => i.id == id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            const removedName = item.name;
            cart = cart.filter(i => i.id != id);
            showNotification(`🗑️ ${removedName} удален из корзины.`, 'warning', 3000);
        } else {
            showNotification('✏️ Количество товара обновлено.', 'success', 2000);
        }
        updateCartModal();
    }
}

function updateCartModal() {
    modalCartItemsElement.innerHTML = '';
    const total = calculateTotal();

    if (cart.length === 0) {
        modalCartItemsElement.innerHTML = '<p style="text-align: center; color: #7A8A99; padding: 30px; font-size: 1.05em;">🛍️ Ваша корзина пуста. Добавьте наши чудесные продукты!</p>';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            const itemHTML = `
                <div class="cart-item" data-id="${item.id}">
                    <span class="item-name">${item.name}</span>
                    <div class="item-quantity-controls">
                        <button class="quantity-btn decrease-quantity" data-id="${item.id}">−</button>
                        <span class="item-quantity-amount">${item.quantity}</span>
                        <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                        <span class="item-price">${itemTotal.toLocaleString('ru-RU')} ₸</span>
                    </div>
                </div>
            `;
            modalCartItemsElement.insertAdjacentHTML('beforeend', itemHTML);
        });
    }

    modalCartTotalElement.textContent = total.toLocaleString('ru-RU') + ' ₸';
    updateCartCount();
}

function addToCart(id) {
    const product = productsData.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    updateCartCount();
    showNotification(`✅ ${product.name} добавлен в корзину!`, 'success', 3000);
}

// -------------------- 5. ФУНКЦИЯ ФИЛЬТРАЦИИ И ПОИСКА --------------------

function applyFiltersAndSearch() {
    const activeFilters = { type: [], ingredient: [] };
    const searchTerm = searchInput.value.toLowerCase().trim();

    filterCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            const type = checkbox.getAttribute('data-type');
            const ingredient = checkbox.getAttribute('data-ingredient');
            if (type) activeFilters.type.push(type);
            if (ingredient) activeFilters.ingredient.push(ingredient);
        }
    });

    const filteredProducts = productsData.filter(product => {
        // Фильтрация
        const matchesType = activeFilters.type.length === 0 || activeFilters.type.includes(product.type);
        const matchesIngredient = activeFilters.ingredient.length === 0 || activeFilters.ingredient.includes(product.ingredient);
        
        // Поиск
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                              product.desc.toLowerCase().includes(searchTerm) ||
                              product.ingredient.toLowerCase().includes(searchTerm);

        return matchesType && matchesIngredient && matchesSearch;
    });

    renderProducts(filteredProducts);
}

// -------------------- 6. РЕНДЕРИНГ И МОДАЛЫ --------------------

function renderProducts(products) {
    productListElement.innerHTML = ''; 
    if (products.length === 0) {
        productListElement.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; font-size: 1.2em; color: #7A8A99;">🔍 По Вашему запросу ничего не найдено. Попробуйте изменить фильтры или поисковый запрос.</p>';
        return;
    }

    products.forEach(product => {
        const ratingStars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
        const cardHTML = `
            <div class="product-card" data-id="${product.id}" onclick="openProductModal(${product.id})">
                <img src="${product.img}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p style="font-size: 0.85em; color: #7A8A99; margin: 5px 0;">${product.type} • ${product.ingredient}</p>
                    <div style="font-size: 0.8em; color: var(--color-accent); margin-bottom: 8px;">
                        ${ratingStars} (${product.reviews} отзывов)
                    </div>
                    <div class="price-box">
                        <span class="price">${product.price.toLocaleString('ru-RU')} ₸</span>
                    </div>
                    <button class="cta-button add-to-cart-btn" data-id="${product.id}" onclick="event.stopPropagation(); addToCart(${product.id})">В корзину</button>
                </div>
            </div>
        `;
        productListElement.insertAdjacentHTML('beforeend', cardHTML);
    });
}

function openProductModal(id) {
    const product = productsData.find(p => p.id === id);
    if (!product) return;

    const content = document.getElementById('product-detail-content');
    const ratingStars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    // Шаблон содержимого модального окна
    content.innerHTML = `
        <div class="product-gallery">
            <img src="${product.img}" alt="${product.name}">
            <div class="price-box" style="margin-top: 20px; background-color: var(--color-background); border: 2px solid var(--color-primary); border-radius: 8px; padding: 15px;">
                <div style="color: var(--color-primary); font-weight: 600;">Цена</div>
                <span class="price" style="color: var(--color-highlight-red); font-size: 1.8em;">${product.price.toLocaleString('ru-RU')} ₸</span>
                <div style="font-size: 0.85em; color: var(--color-accent); margin-top: 10px;">
                    ${ratingStars}<br/><span style="color: #7A8A99;">${product.reviews} проверенных отзывов</span>
                </div>
            </div>
            <button class="cta-button" style="width: 100%; margin-top: 15px;" onclick="addToCart(${product.id}); productModal.style.display='none'; showNotification('✅ Товар успешно добавлен в корзину!');">Добавить в корзину</button>
        </div>
        
        <div class="product-info-details">
            <h3>${product.name}</h3>
            <p style="color: #7A8A99; font-style: italic;">Тип: <strong>${product.type}</strong> | Основной ингредиент: <strong>${product.ingredient}</strong></p>
            
            <div class="product-tabs">
                <div class="tab-buttons">
                    <button class="tab-btn active" data-tab="desc">Описание</button>
                    <button class="tab-btn" data-tab="usage">Применение</button>
                    <button class="tab-btn" data-tab="facts">О Компоненте</button>
                </div>
                <div class="tab-content" id="tab-content-details"></div>
            </div>
        </div>
    `;

    // Логика работы Табов (Вкладок)
    const tabs = content.querySelectorAll('.tab-btn');
    const tabContent = content.querySelector('#tab-content-details');

    const loadTabContent = (container, tabName, product) => {
        let contentHTML = '';
        switch (tabName) {
            case 'desc':
                contentHTML = `<p style="line-height: 1.7;">${product.desc}</p>
                    <h4 style="margin-top: 20px; margin-bottom: 12px;">✨ Преимущества Baldyr Beauty:</h4>
                    <ul style="margin-left: 20px; color: var(--color-text-light);">
                        <li>🌿 Без парабенов, силиконов и синтетических красителей</li>
                        <li>♻️ Экологичная упаковка (Zero Waste)</li>
                        <li>🌊 Богатое содержание морских минералов и аминокислот</li>
                        <li>⭐ Протестировано дерматологами</li>
                        <li>🚫 Не тестируется на животных</li>
                    </ul>`;
                break;
            case 'usage':
                contentHTML = `<h4>📋 Инструкция по применению:</h4><p style="line-height: 1.7; color: var(--color-text-light);">${product.usage}</p>
                    <div style="background-color: #FFF8F0; border-left: 4px solid var(--color-warning); padding: 12px; margin-top: 15px; border-radius: 4px;">
                        <strong>💡 Совет:</strong> Для лучших результатов используйте продукты линии Baldyr в правильном порядке: Очищение → Тонер → Сыворотка → Крем.
                    </div>`;
                break;
            case 'facts':
                contentHTML = `<h4>🔬 Факты о ${product.ingredient}:</h4>
                    <p style="line-height: 1.7; color: var(--color-text-light);">${product.facts}</p>
                    <div style="background-color: #F0F8F7; border-left: 4px solid var(--color-accent); padding: 12px; margin-top: 15px; border-radius: 4px;">
                        <strong>Содержит:</strong> Йод, калий, магний, кальций, витамины A, C, E и более 40 других минералов и микроэлементов.
                    </div>`;
                break;
        }
        container.innerHTML = contentHTML;
    };

    loadTabContent(tabContent, tabs[0].getAttribute('data-tab'), product);
    
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            loadTabContent(tabContent, e.target.getAttribute('data-tab'), product);
        });
    });

    productModal.style.display = "flex";
}


// -------------------- 7. ОБРАБОТЧИКИ СОБЫТИЙ --------------------

// Закрытие модальных окон
document.querySelectorAll('.close-button').forEach(btn => {
    btn.onclick = function() {
        const modalType = this.getAttribute('data-modal');
        if (modalType === 'cart') cartModal.style.display = "none";
        if (modalType === 'product') productModal.style.display = "none";
    }
});

// Открытие модального окна корзины
cartBtn.onclick = function() {
    updateCartModal();
    cartModal.style.display = "flex";
}

// Закрытие модальных окон по клику вне их области
window.onclick = function(event) {
    if (event.target == cartModal) {
        cartModal.style.display = "none";
    }
    if (event.target == productModal) {
        productModal.style.display = "none";
    }
}

// Обработка изменения количества в корзине (+/- кнопки)
document.addEventListener('click', (event) => {
    const target = event.target;
    // Используем parseInt для корректного сравнения ID
    const id = parseInt(target.closest('.cart-item')?.getAttribute('data-id'));

    if (target.classList.contains('increase-quantity')) {
        handleQuantityChange(id, 1);
    } else if (target.classList.contains('decrease-quantity')) {
        handleQuantityChange(id, -1);
    }
});

// Обработка оформления заказа
document.getElementById('modal-checkout-button').addEventListener('click', () => {
    if (cart.length > 0) {
        const total = calculateTotal().toLocaleString('ru-RU');
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        alert(`✅ Заказ принят!\n\nВы заказали ${itemCount} товар(ов) на сумму ${total} ₸.\n\nСпасибо за доверие! Команда Baldyr Beauty свяжется с вами в ближайшее время для уточнения деталей доставки.`);
        cart = [];
        updateCartModal();
        cartModal.style.display = "none";
        showNotification('🎉 Заказ успешно оформлен! Спасибо за покупку!', 'success');
    } else {
        showNotification('🛒 Ваша корзина пуста. Добавьте товары для оформления заказа.', 'warning');
    }
});

// Обработка формы обратной связи (имитация отправки)
feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Получаем значения формы
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    
    // Валидация
    if (!name || !email || !message) {
        showNotification('⚠️ Пожалуйста, заполните все поля формы.', 'warning');
        return;
    }
    
    // Проверка email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('❌ Пожалуйста, введите корректный адрес электронной почты.', 'error');
        return;
    }
    
    // Сохраняем контакт
    savedContacts.push({ name, email, message, date: new Date().toLocaleString('ru-RU') });
    
    // Показываем успех
    showNotification('📧 Спасибо! Сообщение отправлено. Мы ответим в течение 24 часов.', 'success');
    feedbackForm.reset();
    
    console.log('Сохраненные контакты:', savedContacts);
});

// Обработка фильтров
filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', applyFiltersAndSearch);
});

// Обработка поиска
searchBtn.addEventListener('click', applyFiltersAndSearch);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        applyFiltersAndSearch();
    }
});
searchInput.addEventListener('input', applyFiltersAndSearch); // Реал-тайм поиск

// Scroll-to-Top функционал
window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollToTopBtn.style.display = "block";
    } else {
        scrollToTopBtn.style.display = "none";
    }
};

scrollToTopBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};


// -------------------- 8. ИНИЦИАЛИЗАЦИЯ --------------------
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(productsData); 
    updateCartCount(); 
    // Применяем фильтр для инициализации поиска, если есть что-то в строке
    applyFiltersAndSearch(); 
});