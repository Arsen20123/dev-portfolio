console.log('===День 1, блок 1: Старт===');
console.log('Задача 1');
let age = 80;
if (age < 18)
    {
    console.log('Вы несовершеннолетний');
}
   else if (age >= 18 && age < 65) {
    console.log('Вы взрослый');
   }
   else 
   {
    console.log('Вы пенсионер');
   }
console.log('\nЗадача 2:');
let login = 'admin';
let password = '1234';
login = 'user'
if (login == 'admin' && password == '1234'){
    console.log('Доступ разрешён');
    }

    else   {console.log('Доступ запрещён')
}

console.log('\nЗадача 3: Оценка студента');
let score = 85;

if (score >= 90) {
    console.log('5');
}else if (score >= 75) {
    console.log('4');
}else if(score >= 60) {
    console.log('3');
}
else{
    console.log('2');
}