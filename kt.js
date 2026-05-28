//1
function maskPhoneNumbers(phones) {
    return phones.map(phone => {
        const lastDotIndex = phone.lastIndexOf('.');
        if (lastDotIndex === -1) return phone;
        
        const start = phone.substring(0, lastDotIndex + 1);
        const lastPart = phone.substring(lastDotIndex + 1);
        
        if (lastPart.length === 0) return phone;
        
        const firstDigit = lastPart[0];
        return start + firstDigit + '****';
    });
}

let phones = [
    '590.423.4568',
    '650.124.7234',
    '650.507.9879',
    '011.44.1343.529268',
    '011.44.1344.478968',
    '011.44.1644.429267',
    '11.44.1343.52',
    '11.44.1643.52'
];

let maskedPhones = maskPhoneNumbers(phones);

console.log(maskedPhones);

//2
function maskCardNumbers(cards) {
    return cards.map(card => {
        const cleaned = card.replace(/\s/g, '');
        if (cleaned.length < 8) return card;
        
        const firstFour = cleaned.substring(0, 4);
        const lastFour = cleaned.substring(cleaned.length - 4);
        
        return firstFour + '****' + lastFour;
    });
}

let cards = [
    '4000 0012 0056 9499',
    '4000 0013 5456 7379',
    '4000 0014 1456 9869',
    '4000 0015 3466 7859',
    '4000 0016 3556 6899',
    '4000 0017 4456 4699'
];

let maskedCards = maskCardNumbers(cards);

console.log(maskedCards);

//3
function getInfo(prices) {
    let startsWithPrice = 0;
    let endsWithDollar = 0;
    
    for (let item of prices) {
        if (typeof item === 'string') {
            if (item.startsWith('Цена')) {
                startsWithPrice++;
            }
            if (item.endsWith('$')) {
                endsWithDollar++;
            }
        }
    }
    
    return [startsWithPrice, endsWithDollar];
}

let prices = [
    'Цена товара - 1200$',
    'Стоимость - 500$',
    'Цена не определена',
    '9999',
    'Ценовая категория - больше 300$',
    'Цена за услугу 500 EUR',
    '150$'
];

console.log(getInfo(prices));

//4
function kingSayd(string) {
    if (string.startsWith('Король сказал:')) {
        console.log(string);
    } else {
        console.log('Король сказал: ' + string);
    }
}

kingSayd("сегодня хорошая погода");

//5
function listFridayToday() {
    const today = new Date();
    const dayOfWeek = today.getDay();
    
    if (dayOfWeek === 5) {
        console.log("Сегодня пятница");
        return;
    }
    
    if (dayOfWeek === 4) {
        console.log("Пятница была вчера");
        return;
    }
    
    if (dayOfWeek === 6) {
        console.log("Завтра пятница");
        return;
    }
    
    let daysUntilFriday;
    if (dayOfWeek < 5) {
        daysUntilFriday = 5 - dayOfWeek;
    } else {
        daysUntilFriday = (5 + 7 - dayOfWeek) % 7;
        if (daysUntilFriday === 0) daysUntilFriday = 7;
    }
    
    const dayText = daysUntilFriday === 1 ? 'день' : 'дней';
    console.log(`Пятница будет через ${daysUntilFriday} ${dayText}`);
}

listFridayToday();