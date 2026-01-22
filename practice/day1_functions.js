console.log('=== День 1, Блок 2: Функции ===');
function sayHello(name) {
    return `Привет, ${name}!`;
}
console.log('Функция 1: sayHello');
console.log(sayHello('Андрей'))
console.log(sayHello('Лера'));
function isEven(number){
    if (number % 2 == 0){
        return true;
    }else{
        return false;
    }
}
console.log('\nФункция 2: isEven (проверка четности)');
console.log(`4 четное?${isEven(4)}`);
console.log(`7 нечетное?${isEven(7)}`);
console.log(`10 четное?${isEven(10)}`);
function max(a,b){
    if(a > b){
        return a;
    }else{
        return b;
    }
}

console.log('\nФункция 3: max (максимум из двух чисел)');
console.log(`max(10, 5) = ${max(10, 5)}`);
console.log(`max(-34, 16) = ${max(-34, 16)}`);
console.log(`max(16, 16) = ${max(16, 16)}`);
function calculator(a, b, operation){
    if(operation == '+'){
        return a + b;
    }else if (operation == '-'){
        return a-b;
    }else if (operation == '*'){
        return a*b;
    }else if (operation == '/'){
        if (b != 0 ) {
            return a/b;
        }else {
            return 'Ошибка деления на ноль!';
        }
    } else {
        return 'Неизвестная операция';
    }
}  
   
console.log('\nФункция 4: calculator');
console.log(`10 + 5 = ${calculator(10, 5, '+')}`);
console.log(`10 - 5 = ${calculator(10, 5, '-')}`);
console.log(`10 * 5 = ${calculator(10, 5, '*')}`);
console.log(`10 / 5 = ${calculator(10, 5, '/')}`);
console.log(`10 / 0 = ${calculator(10, 0, '/')}`);
console.log(`10 ? 5 = ${calculator(10, 5, '?')}`);
    
function repeatString(str, times){
    let result = '';
    for (let i =0; i < times; i++){
        result = result + str;
    }
    return result;
}
console.log('\nФуткция 5: repeatString');
console.log(`repeatString("Код", 3) = ${repeatString("Код", 3)}`);
console.log(`repeatString("Я стану разработчиком! ", 2) = ${repeatString("Я стану разработчиком! ", 2)}`);
console.log(`repeatString("A", 5) = ${repeatString("A", 5)}`);     