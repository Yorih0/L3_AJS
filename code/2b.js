try
{
  //i
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(json => json.map(item => 
      ({
        id: item.id,
        name: item.name,
        username: item.username,
        email: item.email,
        phone: item.phone
    })))
    .then(map => console.log(map));
  //ii
  fetch('https://jsonplaceholder.typicode.com/todos')
    .then(response => response.json())
    .then(json => json.filter(item => item.completed == false))
    .then(map => console.log(map));
}
catch(error)
{
  console.log("Блин-блинский" + error)
}