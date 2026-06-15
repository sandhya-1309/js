const accountId = 123333
let accountEmail = "sandhya@.com"
var accountPassword = "1234356"
accountCity = "ahemadabad"
let accountState;
// accountId = 2 // not allowe to chenge const

accountEmail = "sandhya123@.com"
accountPassword = "2345"
accountCity = "rajkot"

console.log(accountId);
console.table([accountEmail, accountPassword, accountCity, accountState])

/*
prefer not to you var
because of issue in block scope and functional scope
*/