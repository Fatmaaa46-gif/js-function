
var users = []


function numberOfUsers(){
    var number = prompt("enter the number of users")
    return number
}

function addUser(){
    var name = prompt('enter name of user')
    var id = prompt('enter the unique id of user')
    var balance = prompt('enter balance of user')
    var user={
        name : name ,
        id : id ,
        balance : balance
    }
    users.push(user)
    console.log(users)
}
var num = numberOfUsers();
for (let i = 0 ; i < num ; i++) {
    addUser();
}


function editUserBalanceById(){      //id , newbalance
    var findId = prompt("enter id you want to change his balance")
    var newBalance = prompt('enter the new balance')
    var index = users.findIndex((ele)=> ele.id == findId)
    users[index].balance = newBalance
    console.log(users)
}
function deleteUserById(){         //id
    var deleteId = prompt("enter id you want to delete his user")
    var index = users.findIndex((ele)=> ele.id == deleteId)
    users.splice(index,1)
    console.log(users)
}

editUserBalanceById()
deleteUserById()

